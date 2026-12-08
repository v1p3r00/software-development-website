import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { formatDate } from '../data/articles';
import { isoDate, isPublished } from '../content/frontmatter';
import { site } from '../data/site';
import { projects } from '../data/projects';
import { labs } from '../data/labs';
import { serviceById, topicLab, topicProject, topicService } from '../data/growth';
import { isTopic } from '../data/news';
import { prefetchPage, usePageData } from '../data/pageData';
import type { ArticleData } from '../data/pageData';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useSeo } from '../hooks/useSeo';
import { useGoToSection } from '../hooks/useGoToSection';
import { usePageTransition } from '../lib/pageTransition';
import { startEmbed } from '../lib/embeds';
import { PORTFOLIO, SEARCH, articleHref, sectionPath } from '../lib/routes';
import { articleLd } from '../lib/seo-shared';
import { setContactOrigin, track } from '../lib/track';
import { ArticlesPage } from './lazy';
import Breadcrumbs from '../components/Breadcrumbs';
import TableOfContents from '../components/TableOfContents';
import ShareButtons from '../components/ShareButtons';
import Teaser, { useNow, useRubricName } from '../components/news/Teaser';
import AuthorBox, { Avatar } from '../components/news/AuthorBox';
import { HeadlineList } from '../components/news/Blocks';
import YouTubeBox from '../components/news/YouTubeBox';

export default function Article() {
  const data = usePageData();
  return data.kind === 'article' ? <ArticleView data={data} /> : <ArticleNotFound />;
}

function ArticleNotFound() {
  const { t, lp } = useI18n();
  const g = useGrowth();
  useSeo({ title: t.seo.notFoundTitle, description: t.articles.notFound, path: '/articles/', noindex: true });
  return (
    <div className="grid min-h-[80vh] place-items-center px-6 text-center">
      <div>
        <div className="font-serif text-5xl font-bold">404</div>
        <p className="mt-4 text-[15px] text-muted">{t.articles.notFound}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link to={lp('/')} className="font-medium text-accent hover:underline">
            ← {g.front.frontPage}
          </Link>
          <Link to={lp(SEARCH)} className="font-medium text-accent hover:underline">
            {g.hub.searchTitle} →
          </Link>
        </div>
      </div>
    </div>
  );
}

function ArticleView({ data }: { data: ArticleData }) {
  const { t, lang, lp } = useI18n();
  const g = useGrowth();
  const rubricName = useRubricName();
  const goTo = useGoToSection();
  const { link } = usePageTransition();
  const navigate = useNavigate();
  const now = useNow();
  const { card, cover, html } = data;
  const news = card.news;
  const rubric = card.rubric;
  const topic = isTopic(rubric) ? rubric : null;
  const url = `${site.url}${lp(articleHref(card.slug))}`;
  const rubricHref = lp(sectionPath(rubric));
  const latest = useMemo(() => data.latest.filter((c) => isPublished(c.date, now)).slice(0, 8), [data.latest, now]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [card.slug]);

  const jsonLd = useMemo(
    () =>
      articleLd({
        url,
        title: card.title,
        description: card.description,
        date: card.date,
        updated: data.updated,
        lang: data.lang,
        tags: data.tags,
        images: [cover?.src, data.image].filter((x): x is string => !!x),
        news,
        section: rubricName(rubric),
        crumbs: [
          { name: g.front.frontPage, url: `${site.url}${lp('/')}` },
          { name: rubricName(rubric), url: `${site.url}${rubricHref}` },
        ],
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [url, card, data.updated, data.lang, data.tags, cover, data.image, news, rubric, lang],
  );

  useSeo({
    title: `${card.title} | ${site.brand}`,
    description: card.description,
    path: articleHref(card.slug),
    type: 'article',
    image: data.image,
    // scheduled: reachable by link, but kept out of search results until its date
    noindex: !isPublished(card.date, now),
    langs: data.langs,
    jsonLd,
  });

  const service = topic ? serviceById(topicService[topic]) : null;
  const project = topic ? projects.find((p) => p.id === topicProject[topic]) : undefined;
  const lab = topic && topicLab[topic] ? labs.find((l) => l.id === topicLab[topic]) : undefined;
  const from = { slug: card.slug, topic: topic ?? 'news' };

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
    setContactOrigin({ slug: card.slug, title: card.title, topic: topic ?? 'news' });
    goTo('contact')(e);
  };

  const time = /(\d{2}:\d{2})/.exec(card.date)?.[1];
  const moreTitle = g.article.moreIn.replace('{rubric}', rubricName(rubric));

  return (
    <article className="news-page relative mx-auto w-full max-w-[1320px] px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
      <div className="grid grid-cols-1 gap-x-12 xl:grid-cols-[minmax(0,1fr)_300px]">
        <div className="mx-auto w-full min-w-0 max-w-[740px] xl:mx-0 xl:ml-auto">
          <Breadcrumbs
            items={[
              { label: g.front.frontPage, to: lp('/') },
              { label: rubricName(rubric), to: rubricHref, onClick: link(rubricHref, 'collapse', { slug: card.slug, prepare: () => Promise.all([ArticlesPage.preload(), prefetchPage(rubricHref)]) }) },
              { label: card.title },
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
                    {card.minutes} {t.articles.minutes}
                  </span>
                </>
              )}
            </div>
            <h1 className="mt-3 font-serif text-[clamp(1.9rem,5.2vw,3.1rem)] font-bold leading-[1.1] tracking-[-0.015em] [text-wrap:balance]">{card.title}</h1>
            {card.description && <p className="mt-4 font-serif text-[1.2rem] leading-[1.5] text-muted sm:text-[1.3rem]">{card.description}</p>}

            {/* byline */}
            <div className="mt-6 flex flex-col gap-4 border-y border-line py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <Avatar size={44} />
                <div className="text-[14px] leading-snug">
                  <div>
                    {g.article.by}{' '}
                    <a href={`${lp(PORTFOLIO)}#about`} onClick={goTo('about')} rel="author" className="font-semibold text-text hover:text-accent">
                      {t.ui.fullName}
                    </a>
                    <span className="text-muted">, {g.article.role}</span>
                  </div>
                  <div className="text-dim">
                    {t.articles.published}{' '}
                    <time dateTime={isoDate(card.date)}>
                      {formatDate(card.date, lang)}
                      {time ? ` ${time}` : ''}
                    </time>
                    {data.updated && (
                      <>
                        {' · '}
                        {t.articles.updated} <time dateTime={isoDate(data.updated)}>{formatDate(data.updated, lang)}</time>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <ShareButtons url={url} className="shrink-0" />
            </div>
          </header>

          {cover && (
            <figure className="mt-8">
              <div className="aspect-[16/9] overflow-hidden bg-surface2">
                <img
                  src={cover.src}
                  srcSet={cover.srcSet}
                  sizes={cover.srcSet ? '(min-width: 1024px) 740px, 100vw' : undefined}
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

          {!news && <TableOfContents root=".article-body" title={t.ux.onThisPage} deps={[html]} items={data.toc} className="mt-8 border border-line bg-surface p-5 xl:hidden" />}

          <div
            data-article-body
            className="article-body prose-article mt-8"
            // embedded videos and posts start on a click, and the related-reading link
            // inside the text stays within the app
            onClick={(e) => {
              if (startEmbed(e.target, e)) return;
              const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-internal]');
              if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
              e.preventDefault();
              navigate(a.getAttribute('href')!);
            }}
            dangerouslySetInnerHTML={{ __html: html }}
          />

          {data.tags.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-1.5" aria-label={g.hub.tag}>
              {data.tags.map((tag) => (
                <li key={tag}>
                  <Link to={`${lp(SEARCH)}?tag=${encodeURIComponent(tag)}`} rel="nofollow" className="inline-block border border-line px-2.5 py-1 text-[13px] text-muted transition-colors hover:border-accent hover:text-accent">
                    #{tag}
                  </Link>
                </li>
              ))}
            </ul>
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

          {/* recommended content: a YouTube channel */}
          <YouTubeBox place="article" variant="wide" className="mt-12" />

          {data.related.length > 0 && (
            <section aria-labelledby="related" className="mt-14">
              <div className="nw-sec-head">
                <h2 id="related" className="nw-sec-title">
                  {t.ux.related}
                </h2>
                <Link to={rubricHref} className="nw-sec-more" aria-label={rubricName(rubric)}>
                  →
                </Link>
              </div>
              <ul className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
                {data.related.map((c) => (
                  <li key={c.slug}>
                    <Teaser card={c} variant="compact" />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* the rubric's and the site's latest headlines: in the side column for briefs on wide screens */}
          <div className={`mt-14 grid gap-10 sm:grid-cols-2 ${news ? 'xl:hidden' : ''}`}>
            <HeadlineList id="more-m" title={moreTitle} cards={data.more} more={{ to: rubricHref, label: rubricName(rubric) }} />
            <HeadlineList id="latest-m" title={g.article.latestNews} cards={latest.slice(0, 5)} />
          </div>

          {news && <AuthorBox place="news-article" className="mt-12" />}
        </div>

        {/* side column on wide screens: the contents and the author for long-form, the latest news and the rubric for briefs */}
        <aside className="hidden xl:block">
          {news ? (
            <div className="grid gap-10">
              <HeadlineList id="latest" title={g.article.latestNews} cards={latest} more={{ to: lp(sectionPath('news')), label: g.front.allNews }} />
              <HeadlineList id="more" title={moreTitle} cards={data.more} more={{ to: rubricHref, label: rubricName(rubric) }} />
            </div>
          ) : (
            <div className="sticky top-32 grid max-h-[calc(100vh-9rem)] gap-8 overflow-y-auto pb-4">
              <TableOfContents root=".article-body" title={t.ux.onThisPage} deps={[html]} items={data.toc} />
              <AuthorBox place="article-rail" />
            </div>
          )}
        </aside>
      </div>
    </article>
  );
}
