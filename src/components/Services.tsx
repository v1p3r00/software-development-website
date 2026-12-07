import { Link } from 'react-router-dom';
import { serviceGroups } from '../data/growth';
import { projects } from '../data/projects';
import { labs } from '../data/labs';
import { usePageData } from '../data/pageData';
import { useI18n } from '../i18n';
import { useGrowth } from '../i18n/growth';
import { useGoToSection } from '../hooks/useGoToSection';
import { PORTFOLIO } from '../lib/routes';
import { track } from '../lib/track';
import CheckBand from './CheckBand';
import { Section, SectionHeader } from './ui';

/**
 * Portfolio section 3: three service directions. Each starts from a business
 * situation, says what I build for it, and links one piece of proof of each kind:
 * a case study, a demo and an article.
 */
export default function Services() {
  const { lang, pick, lp } = useI18n();
  const g = useGrowth();
  const goTo = useGoToSection();
  // the titles of the articles the services point to, given with the portfolio page
  const data = usePageData();
  const refs = data.kind === 'refs' ? data.refs : {};

  return (
    <Section id="services">
      <SectionHeader index="03" title={g.services.title} subtitle={g.services.subtitle} right={<p className="max-w-[46ch] text-sm leading-relaxed text-muted sm:text-right">{g.services.intro}</p>} />

      <ol className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {serviceGroups.map((s) => {
          const project = projects.find((p) => p.id === s.projectId);
          const lab = s.labId ? labs.find((l) => l.id === s.labId) : undefined;
          const article = refs[s.articleSlug];
          const proof: [string, string, string][] = [
            ...(project ? [[g.services.proofWork, project.kind ? pick(project.kind) : project.title, lp(`/project/${project.id}/`)] as [string, string, string]] : []),
            ...(lab ? [[g.services.proofDemo, lab.title[lang], lp(lab.path)] as [string, string, string]] : []),
            ...(article ? [[g.services.proofArticle, article, lp(`/articles/${s.articleSlug}/`)] as [string, string, string]] : []),
          ];
          return (
            <li key={s.id} id={`service-${s.id}`} className="flex flex-col border border-line bg-surface p-6 sm:p-7">
              <span className="font-mono text-2xs tracking-tech text-accent">{s.num}</span>
              <h3 className="mt-2 font-serif text-[1.6rem] font-semibold leading-tight">{s.title[lang]}</h3>

              <p className="mt-5 label">{g.services.situation}</p>
              <p className="mt-1.5 text-[16px] leading-relaxed text-text">{s.situation[lang]}</p>

              <p className="mt-5 label">{g.services.offer}</p>
              <p className="mt-1.5 text-[15px] leading-relaxed text-muted">{s.offer[lang]}</p>
              <ul className="mt-3 grid gap-1.5">
                {s.points[lang].map((pt) => (
                  <li key={pt} className="flex gap-2.5 text-[14.5px] text-text/85">
                    <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 bg-accent" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>

              <dl className="mt-6 grid gap-0 border-t border-line">
                {proof.map(([k, label, to]) => (
                  <div key={k} className="border-b border-line py-2.5">
                    <dt className="label">{k}</dt>
                    <dd className="mt-0.5">
                      <Link to={to} className="text-[14.5px] font-medium text-text underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent">
                        {label}
                      </Link>
                    </dd>
                  </div>
                ))}
              </dl>

              <a
                href={`${lp(PORTFOLIO)}#contact`}
                onClick={(e) => {
                  track('contact_cta_click', { place: `service-${s.id}` });
                  goTo('contact')(e);
                }}
                className="nw-btn mt-auto self-start"
                style={{ marginTop: '1.75rem' }}
              >
                {g.services.ask} →
              </a>
            </li>
          );
        })}
      </ol>

      <div className="mt-10">
        <CheckBand />
      </div>
    </Section>
  );
}
