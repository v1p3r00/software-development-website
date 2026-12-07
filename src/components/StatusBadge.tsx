import type { WorkStatus } from '../data/growth';
import { useGrowth } from '../i18n/growth';
import { cx } from './ui';

/** "Client work", "Own project" or "Concept": says plainly what a piece of work is */
export default function StatusBadge({ status, className = '' }: { status?: WorkStatus; className?: string }) {
  const g = useGrowth();
  if (!status) return null;
  const strong = status === 'client' || status === 'clientSummary';
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-[11px] uppercase tracking-tech',
        strong ? 'border-accent/60 text-accent' : 'border-line-strong text-muted',
        className,
      )}
    >
      <span className={cx('h-1.5 w-1.5 shrink-0', strong ? 'bg-accent' : 'bg-line-strong')} aria-hidden />
      {g.status[status]}
    </span>
  );
}
