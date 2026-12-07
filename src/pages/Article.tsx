import { useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { marked } from 'marked';
import { articles, formatDate, inLang, useArticleBody, useListedArticles } from '../data/articles';
import type { Article as ArticleT } from '../data/articles';
import { isoDate, isPublished } from '../content/frontmatter';
import { site } from '../data/site';
import { LANGS, projects } from '../data/projects';
import { labs } from '../data/labs';
import { serviceById, topicLab, topicProject, topicService } from '../data/growth';
import { coverOf, isNews, isTopic, rubricOf } from '../data/news';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { useGoToSection } from '../hooks/useGoToSection';
import { usePageTransition } from '../lib/pageTransition';
import { PORTFOLIO } from '../lib/routes';
import { setContactOrigin, track } from '../lib/track';
import { ArticlesPage } from './lazy';
import Breadcrumbs from '../components/Breadcrumbs';
import TableOfContents from '../components/TableOfContents';
import ShareButtons from '../components/ShareButtons';
import Teaser, { useRubricName } from '../components/news/Teaser';
import AuthorBox, { Avatar } from '../components/news/AuthorBox';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export default function Article() {
  const { slug } = useParams();
  const { t, lang, lp } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const goTo = useGoToSection();
  const { link } = usePageTransition();
  const listed = useListedArticles();
  const navigate = useNavigate();
  const article = articles.find((a) => a.slug === slug);
  const v = article ? inLang(article, lang) : null;
  const cover = article ? coverOf(article, lang) : undefined;
  const news = article ? isNews(article) : false;
  // link previews: a long-form article with a photo shares it with the site's mark
  // (photo-share.jpg), news briefs share the news card, the rest their title card
  const image = !article
    ? undefined
    : news && !(v?.image ?? article.versions.en?.image)
      ? `/og/news.${lang}.png`
      : cover?.srcSet
        ? cover.src.replace(/cover\.\w+$/, 'photo-share.jpg')
        : (v?.image ?? article.versions.en?.image ?? article.versions.hu?.image ?? article.versions.sk?.image);
  const rubric = article ? rubricOf(article) : 'news';
  const topic = isTopic(rubric) ? rubric : null;

  // up to three articles from the same rubric that share the most tags, newest first among equals
  const related = useMemo(() => {
    if (!article || !v) return [] as ArticleT[];
    const mine = new Set(v.tags.map((x) => x.toLowerCase()));
    return listed
      .filter((a) => a.slug !== article.slug && rubricOf(a) === rubric)
      .map((a) => ({ a, score: inLang(a, lang).tags.filter((x) => mine.has(x.toLowerCase())).length }))
      .sort((x, y) => y.score - x.score)
      .slice(0, 3)
      .map((x) => x.a);
  }, [article, v, listed, rubric, lang]);

  // links to other sites open in a new tab; one quiet "related reading" note goes in before the
  // second subheading of a long article, so the text itself points somewhere useful on this site
  const body = useArticleBody(article?.slug, lang);
  const html = useMemo(() => {
    if (body === null) return '';
    let out = (marked.parse(body, { async: false }) as string).replace(
      /<a href="(https?:\/\/(?!softwaredevelopment\.hu)[^"]+)"/g,
      '<a href="$1" target="_blank" rel="noopener noreferrer"',
    );
    const inline = related[0];
    if (!news && inline) {
      const at = out.indexOf('<h2', out.indexOf('<h2') + 1);
      if (at > 0) {
        const r = inLang(inline, lang);
        const note = `<aside class="prose-related"><span>${escapeHtml(g.article.alsoRead)}</span><a href="${lp(`/articles/${inline.slug}/`)}" data-internal>${escapeHtml(r.title)}</a></aside>`;
        out = out.slice(0, at) + note + out.slice(at);
      }
    }
    return out;
  }, [body, related, news, lang, lp, g.article.alsoRead]);

  useEffect(() => window.scrollTo(0, 0), [slug]);

  const jsonLd = useMemo(
    () =>
      article && v
        ? {
            '@context': 'https://schema.org',
            '@type': news ? 'NewsArticle' : 'BlogPosting',
            headline: v.title,
            description: v.description,
            datePublished: isoDate(v.date),
            dateModified: isoDate(v.updated ?? v.date),
            inLanguage: article.versions[lang] ? lang : Object.keys(article.versions)[0],
            keywords: v.tags.join(', '),
            url: `${site.url}${lp(`/articles/${article.slug}/`)}`,
            mainEntityOfPage: `${site.url}${lp(`/articles/${article.slug}/`)}`,
            image: site.url + (cover?.src ?? image ?? site.ogImage),
            author: { '@id': `${site.url}/#person` },
            publisher: { '@id': `${site.url}/#person` },
          }
        : undefined,
    [article, v, lang, image, cover, lp, news],
  );

  useSeo(
    v && article
      ? {
          title: `${v.title} — ${site.name}`,
          description: v.description,
          path: `/articles/${article.slug}/`,
          type: 'article',
          image,
          // scheduled: reachable by link, but kept out of search results until its date
          noindex: !isPublished(article.date),
          langs: LANGS.filter((l) => article.versions[l]),
          jsonLd,
        }
      : { title: t.seo.notFoundTitle, description: t.articles.notFound, path: `/articles/${slug ?? ''}/`, noindex: true },
  );

  if (!article || !v) {
    return (
      <div className="grid min-h-[80vh] place-items-center px-6 text-center">
        <div>
          <div className="font-serif text-5xl font-bold">404</div>
          <p className="mt-4 text-[15px] text-muted">{t.articles.notFound}</p>
          <Link to={lp('/articles/')} className="mt-6 inline-block font-medium text-accent hover:underline">
            ← {t.articles.back}
          </Link>
        </div>
      </div>
    );
  }

  const rubricHref = `${lp('/articles/')}?topic=${rubric}`;
  const service = topic ? serviceById(topicService[topic]) : null;
  const project = topic ? projects.find((p) => p.id === topicProject[topic]) : undefined;
  const lab = topic && topicLab[topic] ? labs.find((l) => l.id === topicLab[topic]) : undefined;
  const from = { slug: article.slug, topic: topic ?? 'news' };

  const nextSteps = [
    service && {
      key: 'service',
      label: g.article.service,
      title: service.title[lang],
      text: service.offer[lang],
      href: `${lp(PORTFOLIO)}#services`,
      onClick: (e: React.MouseEvent) => {
        track('article_to_service', { ...from, service: service.id });
        goTo('services')(e);
      },
    },
    project && {
      key: 'work',
      label: g.article.work,
      title: project.client ? `${project.client}: ${project.kind?.[lang] ?? project.title}` : (project.kind?.[lang] ?? project.title),
      text: project.summary[lang],
      to: lp(`/project/${project.id}/`),
      onClick: () => track('article_to_case_study', { ...from, project: project.id }),
    },
    lab && {
      key: 'demo',
      label: g.article.demo,
      title: lab.title[lang],
      text: lab.tagline[lang],
      to: lp(lab.path),
      onClick: () => track('article_to_demo', { ...from, demo: lab.id }),
    },
  ].filter(Boolean) as { key: string; label: string; title: string; text: string; href?: string; to?: string; onClick: (e: React.MouseEvent) => void }[];

  const askContact = (e: React.MouseEvent) => {
    track('article_contact_click', from);
    setContactOrigin({ slug: article.slug, title: v.title, topic: topic ?? 'news' });
    goTo('contact')(e);
  };

  return (
    <article className="news-page relative mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36 xl:pt-44">
      <div className="grid grid-cols-1 gap-x-12 xl:grid-cols-[minmax(0,1fr)_260px]">
        <div className="mx-auto w-full max-w-[740px] xl:mx-0 xl:ml-auto">
          <Breadcrumbs
            items={[
              { label: g.front.frontPage, to: lp('/') },
              { label: rubricName(rubric), to: rubricHref, onClick: link(rubricHref, 'collapse', { slug: article.slug, prepare: ArticlesPage.preload }) },
              { label: v.title },
            ]}
          />

          <header className="vt-article mt-6">
            <div className="nw-kicker">
              <Link to={rubricHref} className="nw-rubric hover:underline">
                {rubricName(rubric)}
              </Link>
              {!news && (
                <>
                  <span aria-hidden>·</span>
                  <span>
                    {v.minutes} {t.articles.minutes}
                  </span>
                </>
              )}
            </div>
            <h1 className="mt-3 font-serif text-[clamp(2rem,5.2vw,3.25rem)] font-bold leading-[1.08] tracking-[-0.015em] [text-wrap:balance]">{v.title}</h1>
            {v.description && <p className="mt-4 font-serif text-[1.25rem] leading-[1.5] text-muted sm:text-[1.35rem]">{v.description}</p>}

            {/* byline */}
            <div className="mt-6 flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Avatar size={44} />
                <div className="text-[14px] leading-snug">
                  <div>
                    {g.article.by}{' '}
                    <a href={`${lp(PORTFOLIO)}#about`} onClick={goTo('about')} className="font-semibold text-text hover:text-accent">
                      {t.ui.fullName}
                    </a>
                    <span className="text-muted">, {g.article.role}</span>
                  </div>
                  <div className="text-dim">
                    {t.articles.published}{' '}
                    <time dateTime={isoDate(v.date)}>
                      {formatDate(v.date, lang)}
                      {/\d{2}:\d{2}/.test(v.date) ? ` ${/(\d{2}:\d{2})/.exec(v.date)![1]}` : ''}
                    </time>
                    {v.updated && (
                      <>
                        {' · '}
                        {t.articles.updated} <time dateTime={isoDate(v.updated)}>{formatDate(v.updated, lang)}</time>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <ShareButtons url={`${site.url}${lp(`/articles/${article.slug}/`)}`} className="shrink-0" />
            </div>
          </header>

          {cover && (
            <figure className="mt-8">
              <div className="aspect-[16/9] overflow-hidden bg-surface2">
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes={cover.srcSet ? '(min-width: 1024px) 760px, 100vw' : undefined}
                  alt={cover.alt}
                  width={1280}
                  height={720}
                  decoding="async"
                  fetchPriority="high"
                  className="vt-media h-full w-full object-cover"
                />
              </div>
              {cover.credit && (
                <figcaption className="mt-2 text-[12.5px] leading-snug text-dim">
                  {cover.source ? (
                    <a href={cover.source} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-2 hover:text-accent">
                      {cover.credit}
                    </a>
                  ) : (
                    cover.credit
                  )}
                </figcaption>
              )}
            </figure>
          )}

          <TableOfContents
            root=".article-body"
            title={t.ux.onThisPage}
            deps={[html]}
            className="mt-8 border border-line bg-surface p-5 xl:hidden"
          />

          {body === null ? (
            <div className="mt-10 grid gap-3" aria-busy="true">
              {[92, 100, 84, 96, 70].map((w, i) => (
                <div key={i} className="h-4 animate-pulse bg-surface2" style={{ width: `${w}%` }} />
              ))}
            </div>
          ) : (
            <div
              className="article-body prose-article mt-10"
              // the related-reading link inside the text stays within the app
              onClick={(e) => {
                const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-internal]');
                if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
                e.preventDefault();
                navigate(a.getAttribute('href')!);
              }}
              dangerouslySetInnerHTML={{ __html: html }}
            />
          )}

          {v.tags.length > 0 && (
            <div className="mt-10 flex flex-wrap gap-1.5">
              {v.tags.map((tag) => (
                <Link key={tag} to={`${lp('/articles/')}?tag=${encodeURIComponent(tag)}`} className="border border-line px-2.5 py-1 text-[13px] text-muted transition-colors hover:border-accent hover:text-accent">
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* what the reader can do next: the matching service, a case study and a demo */}
          {nextSteps.length > 0 && (
            <section aria-labelledby="next-steps" className="mt-14 border-t-[3px] border-text pt-4">
              <h2 id="next-steps" className="font-serif text-2xl font-bold">
                {g.article.nextTitle}
              </h2>
              <p className="mt-1 text-[15px] text-muted">{g.article.nextIntro}</p>
              <ul className="mt-5 grid gap-4 sm:grid-cols-3">
                {nextSteps.map((s) => {
                  const inner = (
                    <>
                      <span className="label-a">{s.label}</span>
                      <span className="mt-1.5 block font-serif text-[1.1rem] font-semibold leading-snug text-text group-hover:text-accent">{s.title}</span>
                      <span className="mt-1.5 block text-[14px] leading-snug text-muted">{s.text}</span>
                    </>
                  );
                  return (
                    <li key={s.key} className="flex">
                      {s.to ? (
                        <Link to={s.to} onClick={s.onClick} className="group block w-full border border-line bg-surface p-4 transition-colors hover:border-accent">
                          {inner}
                        </Link>
                      ) : (
                        <a href={s.href} onClick={s.onClick} className="group block w-full border border-line bg-surface p-4 transition-colors hover:border-accent">
                          {inner}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* a topic-specific enquiry */}
          {topic && (
            <aside className="mt-8 bg-accent p-6 text-onaccent sm:p-8">
              <h2 className="font-serif text-[1.6rem] font-bold leading-tight">{g.article.askTitle[topic]}</h2>
              <p className="mt-2 max-w-[60ch] text-[15.5px] leading-relaxed opacity-90">{g.article.askText[topic]}</p>
              <a
                href={`${lp(PORTFOLIO)}#contact`}
                onClick={askContact}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 bg-onaccent px-5 py-2.5 text-[15px] font-semibold text-accent transition-opacity hover:opacity-90"
              >
                {g.article.askButton} →
              </a>
            </aside>
          )}

          {news && <AuthorBox place="news-article" className="mt-12" />}

          {related.length > 0 && (
            <section aria-labelledby="related" className="mt-14">
              <div className="nw-sec-head">
                <h2 id="related" className="nw-sec-title">
                  {t.ux.related}
                </h2>
                <Link to={rubricHref} className="nw-sec-more">
                  →
                </Link>
              </div>
              <ul className="grid gap-6 sm:grid-cols-3">
                {related.map((a) => (
                  <li key={a.slug}>
                    <Teaser article={a} variant={news ? 'compact' : 'card'} showImage={!news} />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* right rail on wide screens: contents, then the author */}
        <aside className="hidden xl:block">
          <div className="sticky top-32 grid max-h-[calc(100vh-9rem)] gap-8 overflow-y-auto pb-4">
            <TableOfContents root=".article-body" title={t.ux.onThisPage} deps={[html]} />
            {!news && <AuthorBox place="article-rail" />}
          </div>
        </aside>
      </div>
    </article>
  );
}
