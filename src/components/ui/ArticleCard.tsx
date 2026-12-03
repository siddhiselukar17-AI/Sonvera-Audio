import { Link } from 'react-router-dom';
import { ArticleArt } from './ArticleArt';
import { formatDate } from '../../lib/format';

export function ArticleCard({ to, title, date, tag, excerpt, palette, seed, level = 3 }: { level?: 2 | 3; to: string; title: string; date: string; tag: string; excerpt: string; palette: number; seed: number }) {
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60">
      <div className="aspect-[16/9] overflow-hidden"><ArticleArt palette={palette} seed={seed} className="h-full w-full transition-transform duration-700 group-hover:scale-105" /></div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="flex items-center gap-3 text-xs uppercase tracking-[0.16em]"><span className="text-accent">{tag}</span><span className="text-mist">{formatDate(date)}</span></p>
        <H className="h-card !normal-case"><Link to={to} className="after:absolute after:inset-0 after:content-['']">{title}</Link></H>
        <p className="text-sm text-mist">{excerpt}</p>
        <span className="mt-auto pt-3 text-xs font-semibold uppercase tracking-widest text-accent">Read more</span>
      </div>
    </article>
  );
}
