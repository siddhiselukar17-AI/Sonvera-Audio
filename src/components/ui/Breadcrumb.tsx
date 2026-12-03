import { Link } from 'react-router-dom';
import { ChevronRight } from './Icons';

export interface Crumb { label: string; to?: string }
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-mist">
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}-${i}`} className="flex items-center gap-1.5">
              {c.to && !last ? <Link to={c.to} className="hover:text-accent">{c.label}</Link> : <span aria-current={last ? 'page' : undefined} className={last ? 'text-snow' : ''}>{c.label}</span>}
              {!last && <ChevronRight width={14} height={14} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
