/**
 * npm run build: type check, the browser build (which also writes every page's HTML
 * shell, the sitemaps, feeds and search index), the server build, the prerender, then
 * the standalone T-shirt studio.
 * The build's clock is fixed once here, so all three steps agree on which scheduled
 * articles are out.
 */
import { spawnSync } from 'node:child_process';

process.env.BUILD_NOW ??= new Date().toISOString();

// the newest video of the recommended YouTube channel (keeps the saved list if YouTube is not reached)
spawnSync('node', ['scripts/youtube/latest.mjs'], { stdio: 'inherit' });

const steps = [
  ['npx', ['tsc', '-b']],
  ['npx', ['vite', 'build']],
  ['npx', ['vite', 'build', '-c', 'vite.ssr.config.ts', '--logLevel', 'warn']],
  ['node', ['scripts/prerender.mjs']],
  // the T-shirt studio is an app of its own (apps/polotervezo): built last into dist/polotervezo,
  // so the prerender above only ever sees the site's own pages
  ['npx', ['vite', 'build', '-c', 'vite.polo.config.ts', '--logLevel', 'warn']],
];
for (const [cmd, args] of steps) {
  const started = Date.now();
  const r = spawnSync(cmd, args, { stdio: 'inherit', env: process.env, shell: process.platform === 'win32' });
  if (r.status !== 0) process.exit(r.status ?? 1);
  console.log(`[build] ${[cmd, ...args].join(' ')}: ${((Date.now() - started) / 1000).toFixed(1)}s`);
}
