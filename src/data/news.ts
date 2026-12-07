import type { Article } from './articles';
import { inLang } from './articles';
import type { Lang } from './projects';
import { TOPICS, topicOf } from './growth';
import type { TopicId } from './growth';

/**
 * The news front page sorts every article into one rubric. Short news briefs
 * (tagged ai-news / it-news by the news writers) go under "News", or under a news
 * desk (gaming, hardware …) when their English tags name one. Everything else goes
 * under its topic (websites, software, integration, AI explainers).
 */
export type Desk = 'gaming' | 'hardware' | 'maker' | 'security' | 'linux' | 'creative';
export const DESKS: Desk[] = ['gaming', 'hardware', 'maker', 'security', 'linux', 'creative'];
export type Rubric = 'news' | Desk | TopicId;
export const RUBRICS: Rubric[] = ['news', ...DESKS, ...TOPICS];
/** the long-form topics, each with its own section lower on the front page */
export const TOPICS_ON_FRONT: TopicId[] = TOPICS;

/**
 * English tags that put an it-news brief on a desk. The first matching tag wins,
 * so a writer puts the desk tag right after it-news. AI news (ai-news) stay under News.
 */
const DESK_OF_TAG: Record<string, Desk> = {
  gaming: 'gaming',
  modding: 'gaming',
  hardware: 'hardware',
  gadgets: 'hardware',
  maker: 'maker',
  '3d-printing': 'maker',
  security: 'security',
  'reverse-engineering': 'security',
  linux: 'linux',
  'open-source': 'linux',
  'creative-tools': 'creative',
  'video-production': 'creative',
  '3d-graphics': 'creative',
};

export const isDesk = (r: Rubric): r is Desk => (DESKS as string[]).includes(r);
export const isTopic = (r: Rubric): r is TopicId => (TOPICS as string[]).includes(r);

const NEWS_TAGS = new Set(['ai-news', 'it-news', 'ai-hírek', 'it-hírek', 'ai-správy', 'it-správy', 'news', 'hírek', 'správy']);

/** a news brief, as opposed to a long-form article */
export function isNews(article: Article): boolean {
  return Object.values(article.versions).some((v) => v?.tags.some((t) => NEWS_TAGS.has(t.trim().toLowerCase())));
}

/** the news desk of a brief, from the tags of its English version (else any version) */
export function deskOf(article: Article): Desk | null {
  const v = article.versions.en ?? Object.values(article.versions).find(Boolean);
  const tags = (v?.tags ?? []).map((t) => t.trim().toLowerCase());
  if (tags.includes('ai-news')) return null;
  for (const t of tags) if (DESK_OF_TAG[t]) return DESK_OF_TAG[t];
  return null;
}

export const rubricOf = (article: Article): Rubric => (isNews(article) ? (deskOf(article) ?? 'news') : topicOf(article.slug));

/** whether an article belongs on a rubric's page: News holds every brief, desks included */
export const inRubric = (article: Article, r: Rubric): boolean => (r === 'news' ? isNews(article) : rubricOf(article) === r);

export interface Cover {
  src: string;
  /** smaller sizes, when the photo was saved by scripts/images (cover.webp 1280 px + cover-640.webp) */
  srcSet?: string;
  alt: string;
  credit?: string;
  source?: string;
}

/** `/articles/x/cover.webp` → "…/cover-640.webp 640w, …/cover.webp 1280w" */
export const srcSetOf = (src: string) => (/\/cover\.(webp|jpg)$/.test(src) ? `${src.replace(/cover\.(\w+)$/, 'cover-640.$1')} 640w, ${src} 1280w` : undefined);

/**
 * The photo of an article (`cover` in the frontmatter) in the language shown, else another
 * language's. Never the share picture, which has the title printed on it.
 */
export function coverOf(article: Article, lang: Lang): Cover | undefined {
  const v = inLang(article, lang);
  const other = [article.versions.en, article.versions.hu, article.versions.sk].find((x) => x?.cover);
  const src = v.cover ?? other?.cover;
  if (!src) return undefined;
  return {
    src,
    srcSet: srcSetOf(src),
    // alt text in the language shown, else the title (another language's alt would be read out wrongly)
    alt: v.coverAlt ?? v.title,
    credit: v.coverCredit ?? other?.coverCredit,
    source: v.coverSource ?? other?.coverSource,
  };
}

export const imageOf = (article: Article, lang: Lang): string | undefined => coverOf(article, lang)?.src;

/** "08:00" when the article was published today (Budapest time), else null */
export function timeOf(date: string): string | null {
  const m = /(\d{2}:\d{2})/.exec(date);
  return m ? m[1] : null;
}
