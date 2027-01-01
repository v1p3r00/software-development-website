#!/usr/bin/env python3
"""Builds the character data of the T-shirt studio (apps/polotervezo/public/data, public/tex).

Sources, both CC0 MakeHuman data:
  --mpfb   the `anny/data/mpfb2` folder of the PyPI package `anny` (base mesh, morph targets)
  --ara    the `assets` folder of the npm package `ara3d-data` (packed proxies, skin weights, textures)

  pip download --no-deps anny==0.6.2 && unzip anny-*.whl -d anny
  npm pack ara3d-data@1.4.0 && tar xzf ara3d-data-*.tgz
  python3 build_data.py --mpfb anny/anny/data/mpfb2 --ara package/assets --out ../public
"""
import argparse, gzip, json, os, struct
import numpy as np
from PIL import Image

STEP = 0.0005  # morph delta quantisation, in MakeHuman units (1 unit = 10 cm)

ap = argparse.ArgumentParser()
ap.add_argument('--mpfb', required=True)
ap.add_argument('--ara', required=True)
ap.add_argument('--out', required=True)
ap.add_argument('--no-tex', action='store_true')
args = ap.parse_args()
os.makedirs(f'{args.out}/data', exist_ok=True)
os.makedirs(f'{args.out}/tex', exist_ok=True)

TYPES = {'Uint32Array': '<u4', 'Float32Array': '<f4', 'Uint8Array': 'u1', 'Uint16Array': '<u2', 'Int16Array': '<i2'}


def read_pack(path):
    g = gzip.decompress(open(path, 'rb').read())
    assert g[:4] == b'MHP1'
    n = struct.unpack('<I', g[4:8])[0]
    h = json.loads(g[8:8 + n])
    arr = {a['name']: np.frombuffer(g, dtype=TYPES[a['type']], count=a['length'], offset=8 + n + a['offset']) for a in h['arrays']}
    return h['meta'], arr


def write_pack(path, meta, arrays):
    """[u32 header length][JSON header][arrays, each 4-byte aligned], gzipped."""
    body = b''
    index = []
    for name, a in arrays.items():
        a = np.ascontiguousarray(a)
        t = {'uint8': 'u8', 'uint16': 'u16', 'int16': 'i16', 'uint32': 'u32', 'float32': 'f32'}[str(a.dtype)]
        index.append({'name': name, 'type': t, 'offset': len(body), 'length': int(a.size)})
        body += a.tobytes()
        body += b'\0' * (-len(body) % 4)
    head = json.dumps({'meta': meta, 'arrays': index}, separators=(',', ':')).encode()
    head += b' ' * (-(len(head) + 4) % 4)
    raw = struct.pack('<I', len(head)) + head + body
    with open(path, 'wb') as f:
        f.write(gzip.compress(raw, 9, mtime=0))
    print(f'{path}: {os.path.getsize(path) / 1024:.0f} KB ({len(raw) / 1024:.0f} KB raw)')


def render_mesh(face_sizes, face_verts, face_uvs, uvs):
    """Triangles over unique (vertex, uv) pairs."""
    pairs = {}
    rv, ruv, tris = [], [], []
    uvs = uvs.reshape(-1, 2)
    o = 0
    for n in face_sizes.tolist():
        ids = []
        for k in range(n):
            key = (int(face_verts[o + k]), int(face_uvs[o + k]))
            i = pairs.get(key)
            if i is None:
                i = pairs[key] = len(rv)
                rv.append(key[0])
                ruv.append(uvs[key[1]])
            ids.append(i)
        for k in range(1, n - 1):
            tris += [ids[0], ids[k], ids[k + 1]]
        o += n
    return np.array(rv, np.uint32), np.array(ruv, np.float32).reshape(-1), np.array(tris, np.uint32)


# ---------------------------------------------------------------- base body
meta, base = read_pack(f'{args.ara}/base.pack')
NV = meta['vertexCount']
pos = base['positions'].astype(np.float32)
fv = base['faceVerts']
body_n = int(fv.max()) + 1  # body vertices come first
rv, ruv, tris = render_mesh(np.full(len(fv) // 4, 4), fv, base['faceUVs'], base['uvs'])
assert len(rv) < 65536

# skin weights: the four strongest bones of each vertex
w_off, w_bone, w_val = base['wOff'], base['wBone'], base['wVal']
sk_b = np.zeros((body_n, 4), np.uint8)
sk_w = np.zeros((body_n, 4), np.uint8)
for v in range(body_n):
    b = w_bone[w_off[v]:w_off[v + 1]]
    w = w_val[w_off[v]:w_off[v + 1]]
    top = np.argsort(-w)[:4]
    ww = w[top] / w[top].sum()
    q = np.round(ww * 255).astype(int)
    q[0] += 255 - q.sum()
    sk_b[v, :len(top)] = b[top]
    sk_w[v, :len(top)] = q

bones = []
names = [b['name'] for b in meta['bones']]
used = set(range(body_n))
for b in meta['bones']:
    h, t = meta['joints'][b['head']], meta['joints'][b['tail']]
    used.update(h)
    used.update(t)
    bones.append({'n': b['name'], 'p': names.index(b['parent']) if b['parent'] else -1, 'h': h, 't': t})


def proxy(file, keep_delete=False):
    m, a = read_pack(f'{args.ara}/proxies/{file}.pack')
    prv, puv, ptris = render_mesh(a['faceSizes'], a['faceVerts'], a['faceUVs'], a['uvs'])
    assert len(prv) < 65536
    used.update(int(x) for x in a['refs'])
    for s in m['scale']:
        if s:
            used.update(s[:2])
    out = {
        'refs': a['refs'].astype(np.uint16), 'weights': a['weights'].astype(np.float32), 'offsets': a['offsets'].astype(np.float32),
        'rv': prv.astype(np.uint16), 'uv': puv, 'tris': ptris.astype(np.uint16),
    }
    if keep_delete:
        out['hide'] = a['deleteVerts'].astype(np.uint16)
    return {'scale': m['scale'], 'count': m['vertexCount']}, out


extras = {}
extra_meta = {}
for key, file in [('eyes', 'eyes_high-poly'), ('brows', 'eyebrows_eyebrow001'), ('lashes', 'eyelashes_eyelashes01')]:
    m, a = proxy(file)
    extra_meta[key] = m
    for k, v in a.items():
        extras[f'{key}.{k}'] = v

HAIR = ['short01', 'short02', 'short03', 'short04', 'bob01', 'bob02', 'long01', 'ponytail01', 'braid01', 'afro01']
hair_packs = {h: proxy(f'hair_{h}') for h in HAIR}
# shoes ship without their photo textures (some carry brand marks): the app colours them itself
shoe_packs = {i: proxy(f'shoes_shoes0{i}', True) for i in range(1, 4)}  # 4-6 repeat the same three shapes

used = np.array(sorted(used), np.uint32)
slot = np.full(NV, -1, np.int64)
slot[used] = np.arange(len(used))
print('vertices kept', len(used), 'of', NV, '| body', body_n, '| render verts', len(rv), '| tris', len(tris) // 3)

write_pack(f'{args.out}/data/core.bin', {'nv': NV, 'body': body_n, 'bones': bones, 'extras': extra_meta, 'step': STEP}, {
    'positions': pos, 'used': used.astype(np.uint16), 'rv': rv.astype(np.uint16), 'uv': ruv, 'tris': tris.astype(np.uint16),
    'skinBones': sk_b.reshape(-1), 'skinWeights': sk_w.reshape(-1), **extras,
})
for h, (m, a) in hair_packs.items():
    write_pack(f'{args.out}/data/hair-{h}.bin', m, a)
for i, (m, a) in shoe_packs.items():
    write_pack(f'{args.out}/data/shoes-{i}.bin', m, a)

# ---------------------------------------------------------------- morph targets


def target(rel):
    d = np.zeros((NV, 3), np.float32)
    with gzip.open(f'{args.mpfb}/targets/{rel}.target.gz', 'rt') as f:
        for line in f:
            if not line.strip() or line[0] == '#':
                continue
            p = line.split()
            d[int(p[0])] = (float(p[1]), float(p[2]), float(p[3]))
    return d


T = {}
for g in ('female', 'male'):
    for a in ('young', 'old'):
        for m in ('min', 'average', 'max'):
            for w in ('min', 'average', 'max'):
                T[f'universal-{g}-{a}-{m}muscle-{w}weight'] = target(f'macrodetails/universal-{g}-{a}-{m}muscle-{w}weight')
        for e in ('african', 'asian', 'caucasian'):
            T[f'{e}-{g}-{a}'] = target(f'macrodetails/{e}-{g}-{a}')
for a in ('young', 'old'):
    for w in ('min', 'average', 'max'):
        for c in ('min', 'average', 'max'):
            for f in ('min', 'average', 'max'):
                if c == 'average' and f == 'average':
                    continue
                T[f'breast-{a}-{w}weight-{c}cup-{f}firmness'] = target(f'breast/female-{a}-averagemuscle-{w}weight-{c}cup-{f}firmness')

SINGLE = {
    'torso': ['measure-bust-circ', 'measure-underbust-circ', 'measure-waist-circ', 'measure-hips-circ', 'measure-frontchest-dist', 'measure-shoulder-dist',
              'measure-napetowaist-dist', 'measure-waisttohip-dist', 'torso-scale-depth', 'torso-scale-horiz', 'torso-scale-vert', 'torso-vshape',
              'torso-muscle-dorsi', 'torso-muscle-pectoral'],
    'neck': ['measure-neck-circ', 'measure-neck-height', 'neck-double', 'neck-scale-depth', 'neck-scale-horiz'],
    'arms': ['measure-upperarm-circ', 'measure-upperarm-length', 'measure-lowerarm-length'],
    'hands': ['measure-wrist-circ'],
    'legs': ['measure-thigh-circ', 'measure-knee-circ', 'measure-calf-circ', 'measure-upperleg-height', 'measure-lowerleg-height'],
    'feet': ['measure-ankle-circ'],
    'hip': ['hip-scale-depth', 'hip-scale-horiz', 'hip-scale-vert'],
    'stomach': ['stomach-tone', 'stomach-pregnant'],
    'buttocks': ['buttocks-volume'],
    'pelvis': ['pelvis-tone'],
    'breast': ['breast-dist', 'breast-point'],
    'head': ['head-age', 'head-fat', 'head-scale-depth', 'head-scale-horiz', 'head-scale-vert'],
    'nose': ['nose-scale-depth', 'nose-scale-horiz', 'nose-scale-vert', 'nose-volume', 'nose-hump'],
    'mouth': ['mouth-scale-horiz', 'mouth-scale-vert', 'mouth-upperlip-volume', 'mouth-lowerlip-volume'],
    'chin': ['chin-width', 'chin-prominent', 'chin-height', 'chin-jaw-drop', 'chin-bones'],
    'forehead': ['forehead-scale-vert', 'forehead-temple'],
}
for folder, items in SINGLE.items():
    for it in items:
        for s in ('decr', 'incr'):
            T[f'{it}-{s}'] = target(f'{folder}/{it}-{s}')
for name, folder, a, b in [('hip-waist', 'hip', 'down', 'up'), ('breast-trans', 'breast', 'down', 'up'), ('breast-volume-vert', 'breast', 'down', 'up'),
                           ('nose-point', 'nose', 'down', 'up'), ('eyebrows-trans', 'eyebrows', 'down', 'up'), ('eyebrows-angle', 'eyebrows', 'down', 'up')]:
    T[f'{name}-decr'] = target(f'{folder}/{name}-{a}')
    T[f'{name}-incr'] = target(f'{folder}/{name}-{b}')
for shape in ('oval', 'round', 'rectangular', 'square', 'triangular', 'invertedtriangular', 'diamond'):
    T[f'head-{shape}'] = target(f'head/head-{shape}')
PAIRED = {
    'arms': ['upperarm-fat', 'upperarm-muscle', 'lowerarm-fat', 'lowerarm-muscle', 'upperarm-shoulder-muscle'],
    'legs': ['upperleg-fat', 'upperleg-muscle', 'lowerleg-fat', 'lowerleg-muscle'],
    'hands': ['hand-scale'],
    'feet': ['foot-scale'],
    'eyes': ['eye-scale'],
    'cheek': ['cheek-volume', 'cheek-bones'],
    'ears': ['ear-scale', 'ear-wing'],
}
for folder, items in PAIRED.items():
    for it in items:
        for s in ('decr', 'incr'):
            T[f'{it}-{s}'] = target(f'{folder}/l-{it}-{s}') + target(f'{folder}/r-{it}-{s}')
T['eye-dist-decr'] = target('eyes/l-eye-trans-in') + target('eyes/r-eye-trans-in')
T['eye-dist-incr'] = target('eyes/l-eye-trans-out') + target('eyes/r-eye-trans-out')

names, counts, idx_parts, val_parts = [], [], [], [[], [], []]
for name, d in T.items():
    q = np.round(d[used] / STEP).astype(np.int32)
    hit = np.nonzero(np.abs(q).max(1) > 0)[0]
    assert np.abs(q).max() < 32767, name
    names.append(name)
    counts.append(len(hit))
    idx_parts.append(np.diff(hit, prepend=0).astype(np.uint16))  # slots in `used`, delta coded
    for k in range(3):
        val_parts[k].append(np.diff(q[hit, k], prepend=0).astype(np.int16))
arrays = {'idx': np.concatenate(idx_parts)}
for k, ax in enumerate('xyz'):
    v = np.concatenate(val_parts[k]).view(np.uint16)
    arrays[f'{ax}lo'] = (v & 255).astype(np.uint8)
    arrays[f'{ax}hi'] = (v >> 8).astype(np.uint8)
write_pack(f'{args.out}/data/shapes.bin', {'names': names, 'counts': counts, 'step': STEP}, arrays)
print(len(names), 'targets,', sum(counts), 'entries')

# ---------------------------------------------------------------- textures
if not args.no_tex:
    tx = f'{args.ara}/textures'
    for age in ('young', 'middleage', 'old'):
        for eth in ('caucasian', 'asian', 'african'):
            for g in ('female', 'male'):
                Image.open(f'{tx}/skin_{age}_{eth}_{g}.jpg').convert('RGB').resize((1024, 1024), Image.LANCZOS).save(
                    f'{args.out}/tex/skin-{age}-{eth}-{g}.jpg', quality=82, optimize=True, progressive=True)
    for h in HAIR:
        Image.open(f'{tx}/hair_{h}_dye.png').convert('RGBA').resize((1024, 1024), Image.LANCZOS).save(f'{args.out}/tex/hair-{h}.webp', quality=78, method=6)
    for e in ('brown', 'darkbrown', 'blue', 'green', 'grey', 'lightblue'):
        Image.open(f'{tx}/eyes_{e}.png').convert('RGBA').resize((256, 256), Image.LANCZOS).save(f'{args.out}/tex/eyes-{e}.webp', quality=85, method=6)
    Image.open(f'{tx}/eyebrows_eyebrow001.png').convert('RGBA').resize((512, 512), Image.LANCZOS).save(f'{args.out}/tex/brows.webp', quality=85, method=6)
    Image.open(f'{tx}/eyelashes_eyelashes01.png').convert('RGBA').resize((512, 512), Image.LANCZOS).save(f'{args.out}/tex/lashes.webp', quality=85, method=6)
