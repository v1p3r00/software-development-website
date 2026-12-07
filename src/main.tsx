import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { LanguageProvider } from './i18n';
import { applyInitialLang } from './i18n/initialUrl';
import { ThemeProvider } from './hooks/useTheme';
import { PAGE_DATA_ID, seedPageData } from './data/pageData';
import type { PageData } from './data/pageData';
import { preloadRoute } from './pages/lazy';
import '@fontsource-variable/archivo';
import '@fontsource-variable/fraunces';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/caveat/500.css';
import './index.css';

// the page's data, written into it by the build (the article text itself is read from the markup);
// kept under the address it belongs to, also when the visitor is sent on to their language below
const servedPath = window.location.pathname;
const embedded = document.getElementById(PAGE_DATA_ID);
if (embedded?.textContent) {
  try {
    const data = JSON.parse(embedded.textContent) as PageData;
    if (data.kind === 'article' && !data.html) data.html = document.querySelector('[data-article-body]')?.innerHTML ?? '';
    seedPageData(servedPath, data);
  } catch {
    /* the page loads its data like any other page */
  }
}

const moved = applyInitialLang();

const app = (
  <StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);

// pages are prerendered at build time (scripts/prerender.ts): pick up that HTML
// instead of rebuilding it — unless the address just changed (a returning
// Hungarian or Slovak visitor sent from / to /hu/ or /sk/), when the markup no longer matches
const root = document.getElementById('root')!;
if (root.firstElementChild && !moved) {
  // the page's own code first (it is already on its way: the page preloads it), so the
  // prerendered markup is taken over in one go instead of waiting behind a loading state
  void preloadRoute(window.location.pathname)
    .catch(() => undefined)
    .then(() => hydrateRoot(root, app));
} else {
  root.textContent = '';
  createRoot(root).render(app);
}
