import { Link } from 'react-router-dom';
import type { Rubric } from '../../data/news';
import type { Card } from '../../data/pageData';
import { useI18n } from '../../i18n';
import { sectionPath } from '../../lib/routes';
import Teaser, { useRubricName } from './Teaser';

/**
 * The building blocks the front page and the rubric pages share: a rubric heading,
 * the top-stories block, and the grid of news desks.
 */

/** takes the first `n` cards that pass `keep` and are not used yet, and marks them used */
export function take(list: Card[], used: Set<string>, n: number, keep: (c: Card) => boolean = () => true) {
  const out: Card[] = [];
  for (const c of list) {
    if (out.length >= n) break;
    if (used.has(c.slug) || !keep(c)) continue;
    out.push(c);
    used.add(c.slug);
  }
  return out;
}

/**
 * The lead of a list: the newest article with a photo from the last `hours`, else the newest.
 * `now` is the site clock (`2026-12-07T18:45:00`).
 */
export function pickLead(list: Card[], now: string, hours = 24): Card | undefined {
  const since = new Date(Date.parse(`${now.slice(0, 19)}Z`) - hours * 3600e3).toISOString().slice(0, 16);
  return list.find((c) => c.cover && c.date.replace(' ', 'T') >= since) ?? list[0];
}

export function RubricHead({ rubric, id, label, to }: { rubric: Rubric | null; id: string; label?: string; to?: string }) {
  const { lp } = useI18n();
  const name = useRubricName();
  const href = to ?? lp(sectionPath(rubric));
  const title = label ?? (rubric ? name(rubric) : '');
  return (
    <div className="nw-sec-head">
      <h2 id={id} className="nw-sec-title">
        <Link to={href}>{title}</Link>
      </h2>
      <Link to={href} className="nw-sec-more" aria-hidden tabIndex={-1}>
        →
      </Link>
    </div>
  );
}

/**
 * The lead story, four headlines beside it (the first with its photo) and three more.
 * With a photo the lead fills its column and the three run in a row underneath; without
 * one they stack under the lead's text, so the column does not end in empty space.
 */
export function TopStories({ lead, side, below, label, id }: { lead: Card; side: Card[]; below: Card[]; label: string; id: string }) {
  const stacked = !lead.cover && below.length > 0;
  return (
    <section aria-labelledby={id} className="nw-top border-b border-line pb-8">
      <h2 id={id} className="sr-only">
        {label}
      </h2>
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
        <div className="min-w-0">
          <Teaser card={lead} variant="lead" />
          {stacked && (
            <ul className="mt-8 border-t-2 border-text">
              {below.map((c) => (
                <li key={c.slug} className="border-b border-line py-4 last:border-b-0">
                  <Teaser card={c} variant="row" />
                </li>
              ))}
            </ul>
          )}
        </div>
        {side.length > 0 && (
          <ul className="grid content-start gap-0 md:border-l md:border-line md:pl-8">
            {side.map((c, i) => (
              <li key={c.slug} className="border-t border-line py-4 first:border-t-0 first:pt-0">
                <Teaser card={c} variant="compact" showImage={i === 0} />
              </li>
            ))}
          </ul>
        )}
      </div>
      {!stacked && below.length > 0 && (
        <ul className="mt-7 grid grid-cols-1 border-t border-line sm:grid-cols-3 sm:gap-6">
          {below.map((c) => (
            <li key={c.slug} className="border-b border-line py-4 sm:border-b-0">
              <Teaser card={c} variant="line" />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** a block per news desk: its newest brief with the photo, then three headlines */
export function DeskGrid({ desks }: { desks: { rubric: Rubric; items: Card[] }[] }) {
  if (!desks.length) return null;
  return (
    <div className="grid grid-cols-1 gap-x-8 border-b border-line md:grid-cols-2 xl:grid-cols-3">
      {desks.map(({ rubric, items }) => (
        <section key={rubric} aria-labelledby={`rubric-${rubric}`} className="min-w-0 py-8">
          <RubricHead rubric={rubric} id={`rubric-${rubric}`} />
          <ul>
            {items.map((c, i) => (
              <li key={c.slug} className="border-t border-line py-3 first:border-t-0 first:pt-0">
                <Teaser card={c} variant={i === 0 ? 'compact' : 'line'} showImage={i === 0} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** a titled list of headlines for a side column */
export function HeadlineList({ id, title, cards, more }: { id: string; title: string; cards: Card[]; more?: { to: string; label: string } }) {
  if (!cards.length) return null;
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="nw-box-title">
        {title}
      </h2>
      <ol className="mt-2">
        {cards.map((c) => (
          <li key={c.slug} className="border-b border-line py-3 last:border-b-0">
            <Teaser card={c} variant="line" />
          </li>
        ))}
      </ol>
      {more && (
        <Link to={more.to} className="mt-2 inline-block text-[14px] font-semibold text-accent hover:underline">
          {more.label} →
        </Link>
      )}
    </section>
  );
}
