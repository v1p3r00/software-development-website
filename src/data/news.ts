import type { Article } from './articles';
import { inLang } from './articles';
import type { Lang } from './projects';
import { topicOf } from './growth';
import type { TopicId } from './growth';

/**
 * The news front page sorts every article into one rubric: short news briefs
 * (tagged ai-news / it-news by the news writers) go under "News", everything else
 * under its topic (websites, software, integration, AI explainers).
 */
export type Rubric = 'news' | TopicId;
export const RUBRICS: Rubric[] = ['news', 'websites', 'software', 'integration', 'ai'];

const NEWS_TAGS = new Set(['ai-news', 'it-news', 'ai-hírek', 'it-hírek', 'ai-správy', 'it-správy', 'news', 'hírek', 'správy']);

/** a news brief, as opposed to a long-form article */
export function isNews(article: Article): boolean {
  return Object.values(article.versions).some((v) => v?.tags.some((t) => NEWS_TAGS.has(t.trim().toLowerCase())));
}

export const rubricOf = (article: Article): Rubric => (isNews(article) ? 'news' : topicOf(article.slug));

/** the photo (`cover`) of the language shown, else another language's: never the share picture, which has the title printed on it */
export function imageOf(article: Article, lang: Lang): string | undefined {
  const v = inLang(article, lang);
  return v.cover ?? article.versions.en?.cover ?? article.versions.hu?.cover ?? article.versions.sk?.cover;
}

/** "08:00" when the article was published today (Budapest time), else null */
export function timeOf(date: string): string | null {
  const m = /(\d{2}:\d{2})/.exec(date);
  return m ? m[1] : null;
}
