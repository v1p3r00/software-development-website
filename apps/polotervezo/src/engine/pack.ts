/** A data pack: [u32 header length][JSON header][typed arrays], gzipped (see tools/build_data.py). */
export type Arr = Uint8Array | Uint16Array | Int16Array | Uint32Array | Float32Array;
export interface Pack<M = unknown> {
  meta: M;
  a: Record<string, Arr>;
}

const TYPES = { u8: Uint8Array, u16: Uint16Array, i16: Int16Array, u32: Uint32Array, f32: Float32Array } as const;

async function gunzip(buf: ArrayBuffer): Promise<ArrayBuffer> {
  const b = new Uint8Array(buf, 0, 2);
  // a host that already sent the file with Content-Encoding: gzip hands us the plain bytes
  if (b[0] !== 0x1f || b[1] !== 0x8b) return buf;
  const stream = new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).arrayBuffer();
}

/** The same pack as text, for hosts that do not serve binary files: {"gz": base64} (see tools/pack_json.py). */
async function loadText(url: string): Promise<ArrayBuffer | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const text = atob(((await res.json()) as { gz: string }).gz);
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i++) bytes[i] = text.charCodeAt(i);
    return bytes.buffer;
  } catch {
    return null;
  }
}

export async function loadPack<M>(url: string, onBytes?: (n: number) => void): Promise<Pack<M>> {
  const res = await fetch(url).catch(() => null);
  let raw: ArrayBuffer;
  if (!res?.ok) {
    const text = await loadText(url.replace(/\.bin$/, '.json'));
    if (!text) throw new Error(`${url}: ${res?.status ?? 'no answer'}`);
    onBytes?.(text.byteLength);
    raw = text;
  } else if (onBytes && res.body) {
    const reader = res.body.getReader();
    const parts: Uint8Array[] = [];
    let n = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      n += value.length;
      onBytes(value.length);
    }
    const all = new Uint8Array(n);
    let o = 0;
    for (const p of parts) {
      all.set(p, o);
      o += p.length;
    }
    raw = all.buffer;
  } else raw = await res.arrayBuffer();
  const buf = await gunzip(raw);
  const headLen = new DataView(buf).getUint32(0, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, headLen))) as {
    meta: M;
    arrays: { name: string; type: keyof typeof TYPES; offset: number; length: number }[];
  };
  const a: Record<string, Arr> = {};
  for (const d of head.arrays) a[d.name] = new TYPES[d.type](buf, 4 + headLen + d.offset, d.length);
  return { meta: head.meta, a };
}
