/**
 * Refreshes src/data/youtube.json, the newest videos of the recommended YouTube channel,
 * from the channel's public feed (no API key). Runs first in npm run build, so the
 * hourly deploy shows the newest video. If YouTube cannot be reached, the file in the
 * repository stays as it is and the build goes on.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('../../src/data/youtube.json', import.meta.url));
const data = JSON.parse(readFileSync(FILE, 'utf8'));
const feed = `https://www.youtube.com/feeds/videos.xml?channel_id=${data.channelId}`;

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .trim();

try {
  const res = await fetch(feed, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)]
    .map(([, e]) => ({
      id: /<yt:videoId>([\w-]{11})<\/yt:videoId>/.exec(e)?.[1],
      title: decode(/<title>([\s\S]*?)<\/title>/.exec(e)?.[1] ?? ''),
      published: /<published>([^<]+)<\/published>/.exec(e)?.[1] ?? '',
      short: /<link rel="alternate" href="https:\/\/www\.youtube\.com\/shorts\//.test(e),
    }))
    .filter((v) => v.id && v.title)
    .slice(0, 15);
  if (!videos.length) throw new Error('no videos in the feed');
  writeFileSync(FILE, JSON.stringify({ ...data, videos }, null, 2) + '\n');
  console.log(`[youtube] newest: ${videos[0].title}`);
} catch (err) {
  console.warn(`[youtube] feed not reached (${err.message}), keeping src/data/youtube.json`);
}
