import { useEffect } from 'react';
import type { MouseEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { projects } from '../data/projects';
import { useI18n } from '../i18n';
import ProjectVisual from '../components/ProjectVisual';
import { Arrow } from '../components/ui';
import StatusBadge from '../components/StatusBadge';
import { featuredWork, projectStatus, serviceGroups } from '../data/growth';
import { useGrowth } from '../i18n/growth';
import { setContactOrigin, track } from '../lib/track';
import { clip, useSeo } from '../hooks/useSeo';
import { site } from '../data/site';
import Breadcrumbs from '../components/Breadcrumbs';
import { useGoToSection } from '../hooks/useGoToSection';
import { PORTFOLIO } from '../lib/routes';

export default function ProjectDetail() {
  const { id } = useParams();
  const { t, pick, lp } = useI18n();
  const g = useGrowth();
  const goTo = useGoToSection();
  const project = projects.find((p) => p.id === id);
  const idx = projects.findIndex((p) => p.id === id);
  const next = projects[(idx + 1) % projects.length];

  useSeo(
    project
      ? {
          title: `${project.title}${project.kind ? ` — ${pick(project.kind)}` : ''} | ${site.name}`,
          description: clip(pick(project.context)),
          path: `/project/${project.id}/`,
        }
      : { title: t.seo.notFoundTitle, description: t.seo.homeDescription, path: '/', noindex: true },
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div>
          <div className="display text-5xl">404</div>
          <Link to={lp('/')} className="label-a mt-4 inline-block">
            ← {t.projects.back}
          </Link>
        </div>
      </div>
    );
  }

  const feature = featuredWork.find((f) => f.projectId === project.id);
  const service = serviceGroups.find((sg) => sg.projectId === project.id || sg.id === feature?.service);
  const blocks = [
    { label: t.projects.detail.context, body: pick(project.context) },
    { label: t.projects.detail.approach, body: pick(project.approach) },
    ...(feature ? [{ label: g.work.decision, body: pick(feature.decision) }] : []),
    { label: t.projects.detail.outcome, body: pick(project.outcome) },
  ];

  const ask = (e: MouseEvent<HTMLAnchorElement>) => {
    track('contact_cta_click', { from: 'case_study', project: project.id });
    setContactOrigin(null);
    goTo('contact')(e);
  };

  return (
    <article className="relative pt-32 sm:pt-36">
      <div className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <Breadcrumbs items={[{ label: t.ux.home, to: lp('/') }, { label: t.ux.projects, to: `${lp(PORTFOLIO)}#projects`, onClick: goTo('projects') }, { label: project.title }]} />

        <header className="mt-6 border-b border-line pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2">
            <StatusBadge status={projectStatus[project.id]} />
            {project.kind && <span className="text-[15px] text-muted">{pick(project.kind)}</span>}
          </div>
          <h1 className="display text-[clamp(2.2rem,6vw,4.2rem)] leading-[1.04]">{project.title}</h1>
          <p className="mt-5 max-w-[62ch] font-serif text-[1.2rem] leading-relaxed text-muted sm:text-[1.3rem]">{pick(project.summary)}</p>
        </header>

        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-12 lg:gap-10">
          {/* facts */}
          <aside className="lg:order-2 lg:col-span-4 lg:border-l lg:border-line lg:pl-8">
            <dl className="border-t border-line">
              {[
                [t.projects.detail.category, t.projects.categories[project.category]],
                [t.projects.detail.role, pick(project.role)],
                ...(project.period ? [[t.projects.detail.period, project.period.replace('present', t.ui.present)]] : []),
                ...(project.client ? [[t.ui.client, project.client]] : []),
              ].map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] gap-4 border-b border-line py-3">
                  <dt className="text-[13px] text-dim">{k}</dt>
                  <dd className="text-[14px] text-text">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6">
              <div className="mb-3 text-[13px] text-dim">{t.projects.detail.stack}</div>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="border border-line px-2 py-1 text-[12px] text-muted">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-8 border-l-2 border-line-strong pl-4 text-[13px] leading-relaxed text-dim">{t.projects.detail.confidential}</p>
          </aside>

          {/* story */}
          <div className="lg:order-1 lg:col-span-8">
            <figure className="border border-line bg-surface">
              <div className="mx-auto w-full max-w-[720px]">
                <ProjectVisual variant={project.visual} />
              </div>
              <figcaption className="border-t border-line px-4 py-2 text-[13px] text-dim">{g.work.illustration}</figcaption>
            </figure>

            <div className="mt-10 space-y-9">
              {blocks.map((b) => (
                <section key={b.label}>
                  <h2 className="mb-3 font-serif text-[1.45rem] font-semibold leading-snug text-text">{b.label}</h2>
                  <p className="max-w-[68ch] text-[16.5px] leading-[1.75] text-muted">{b.body}</p>
                </section>
              ))}
            </div>

            {/* what to do next */}
            <section className="mt-12 border-t-2 border-text pt-6">
              <h2 className="font-serif text-[1.6rem] font-semibold leading-snug">{g.work.ctaTitle}</h2>
              <p className="mt-2 max-w-[58ch] text-[16px] leading-relaxed text-muted">{g.work.ctaText}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a href={`${lp(PORTFOLIO)}#contact`} onClick={ask} className="nw-btn">
                  {g.hero.primary}
                </a>
                {service && (
                  <a href={`${lp(PORTFOLIO)}#services`} onClick={goTo('services')} className="nw-btn-ghost">
                    {g.services.subtitle}: {pick(service.title)}
                  </a>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* next case study */}
        <Link to={lp(`/project/${next.id}`)} className="group mb-20 flex items-center justify-between gap-6 border-t border-line py-8">
          <div>
            <div className="mb-1 text-[13px] text-dim">{t.projects.next}</div>
            <div className="font-serif text-[clamp(1.5rem,4vw,2.4rem)] font-semibold leading-tight transition-colors group-hover:text-accent">{next.title}</div>
          </div>
          <Arrow className="h-4 w-12 shrink-0 text-dim transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent" />
        </Link>
      </div>
    </article>
  );
}
