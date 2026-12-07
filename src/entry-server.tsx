/**
 * Build-time renderer: scripts/prerender.mjs calls render() for every page and
 * writes the HTML into dist, so the first paint needs no JavaScript.
 * prerender() waits for lazy routes and data, unlike renderToString.
 */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import App from './App';
import { LanguageProvider } from './i18n';
import { ThemeProvider } from './hooks/useTheme';
import { clearPageData, embedJson, seedPageData } from './data/pageData';
import type { PageData } from './data/pageData';
import { loadCatalog, pageDataFor } from './data/catalog.server';
import { preloadRoute } from './pages/lazy';
export { routeFile } from './pages/lazy';

export { loadCatalog, pageDataFor };
export { listPages } from './data/catalog.server';

export interface Rendered {
  html: string;
  /** the page's data as JSON for <script id="page-data">, without the article text (it is in the markup) */
  json: string;
  data: PageData;
}

export async function render(url: string): Promise<Rendered> {
  const data = pageDataFor(url) ?? { kind: 'none' };
  clearPageData();
  seedPageData(url, data);
  // the page's own code is loaded first, so nothing suspends and the markup comes out in order
  await preloadRoute(url);
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <ThemeProvider>
        <StaticRouter location={url}>
          <LanguageProvider>
            <App />
          </LanguageProvider>
        </StaticRouter>
      </ThemeProvider>
    </StrictMode>,
    // never split the page into chunks that a script has to put back in place
    { progressiveChunkSize: Number.POSITIVE_INFINITY },
  );
  let html = '';
  for await (const chunk of prelude as unknown as AsyncIterable<string | Uint8Array>) html += typeof chunk === 'string' ? chunk : new TextDecoder().decode(chunk);
  const json = embedJson(data.kind === 'article' ? { ...data, html: '' } : data);
  return { html, json, data };
}
