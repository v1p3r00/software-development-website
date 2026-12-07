import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { featuredWork, projectStatus } from '../data/growth';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import ProjectVisual from './ProjectVisual';
import StatusBadge from './StatusBadge';
import { Arrow, Section, SectionHeader } from './ui';

/**
 * Home section 2: two client projects told as short case studies (problem, role,
 * solution, one decision, outcome), then a compact list of the other case studies.
 */
export default function FeaturedWork() {
  const { t, pick, lp } = useI18n();
  const g = useGrowth();
  const featuredIds = new Set(featuredWork.map((f) => f.projectId));
  const others = projects.filter((p) => !featuredIds.has(p.id));

  return (
    <Section id="projects">
      <SectionHeader index="02" title={g.work.title} subtitle={g.work.subtitle} right={<p className="max-w-[46ch] text-sm leading-relaxed text-muted sm:text-right">{g.work.intro}</p>} />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {featuredWork.map((f) => {
          const p = projects.find((x) => x.id === f.projectId)!;
          const to = lp(`/project/${p.id}/`);
          const rows: [string, string][] = [
            [g.work.problem, pick(f.problem)],
            [g.work.role, pick(f.role)],
            [g.work.solution, pick(f.solution)],
            [g.work.decision, pick(f.decision)],
            [g.work.outcome, pick(f.outcome)],
          ];
          return (
            <article key={p.id} className="fw-card flex flex-col border border-line bg-surface">
              <figure className="relative border-b border-line">
                <div className="aspect-[16/7] overflow-hidden">
                  <ProjectVisual variant={p.visual} />
                </div>
                <figcaption className="absolute bottom-2 right-2 bg-bg/80 px-1.5 py-0.5 font-mono text-[10.5px] uppercase tracking-tech text-muted">
                  {g.work.illustration}
                </figcaption>
              </figure>
              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <StatusBadge status={projectStatus[p.id]} />
                  {p.period && <span className="label">{p.period.replace('present', t.ui.present)}</span>}
                </div>
                <h3 className="mt-4 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight sm:text-[1.75rem]">
                  {p.client ?? p.title}
                  {p.kind && <span className="mt-1 block text-base font-semibold normal-case tracking-normal text-muted">{pick(p.kind)}</span>}
                </h3>
                <dl className="mt-6 grid gap-4">
                  {rows.map(([k, v], i) => (
                    <div key={k} className={i === 3 ? 'border-l-2 border-accent pl-4' : 'pl-[18px]'}>
                      <dt className={i === 3 ? 'label-a' : 'label'}>{k}</dt>
                      <dd className="mt-1 text-[15px] leading-relaxed text-text/85">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-auto pt-7">
                  <Link to={to} className="group inline-flex items-center gap-3 font-mono text-[12.5px] uppercase tracking-tech text-accent transition-colors hover:text-text">
                    {g.work.open}
                    <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-12">
        <h3 className="label mb-3">{g.work.others}</h3>
        <ul className="grid grid-cols-1 border-t border-line sm:grid-cols-2 sm:gap-x-8 xl:grid-cols-3">
          {others.map((p) => (
            <li key={p.id} className="border-b border-line">
              <Link to={lp(`/project/${p.id}/`)} className="group flex items-center justify-between gap-4 py-3.5">
                <span className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold text-text transition-colors group-hover:text-accent">
                    {p.client ? `${p.client} · ` : ''}
                    {p.kind ? pick(p.kind) : p.title}
                  </span>
                  <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-tech text-dim">{g.status[projectStatus[p.id] ?? 'client']}</span>
                </span>
                <Arrow className="shrink-0 text-dim transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
