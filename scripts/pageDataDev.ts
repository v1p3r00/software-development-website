import type { Plugin } from 'vite';

/**
 * Development only: `npm run dev` has no prerendered pages to take page data from,
 * so the app asks the dev server instead (GET /__page-data?path=/hu/articles/x/),
 * which answers from the article catalog (src/data/catalog.server.ts). The catalog
 * is read again whenever an article file changes. The search index is served the
 * same way under /search/<lang>/.
 */
export function pageDataDev(): Plugin {
  return {
    name: 'page-data-dev',
    apply: 'serve',
    configureServer(server) {
      const load = () => server.ssrLoadModule('/src/data/catalog.server.ts') as Promise<typeof import('../src/data/catalog.server.ts')>;
      server.watcher.on('all', async (_event, file) => {
        if (/src[\\/]content[\\/]articles[\\/]/.test(file)) (await load()).resetCatalog();
      });
      server.middlewares.use(async (req, res, next) => {
        const url = new URL(req.url ?? '/', 'http://dev');
        try {
          if (url.pathname === '/__page-data') {
            const catalog = await load();
            const data = catalog.pageDataFor(url.searchParams.get('path') ?? '/') ?? { kind: 'none' };
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
            return;
          }
          const m = /^\/search\/(en|hu|sk)\/([\w-]+)\.json$/.exec(url.pathname);
          if (m) {
            const catalog = await load();
            const files = catalog.searchIndexFiles(m[1] as 'en' | 'hu' | 'sk');
            const body = files[m[2]];
            if (!body) return next();
            res.setHeader('Content-Type', 'application/json');
            res.end(body);
            return;
          }
        } catch (err) {
          server.config.logger.error(String(err));
        }
        next();
      });
    },
  };
}
