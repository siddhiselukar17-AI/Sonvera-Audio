import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { Pagination } from '../components/ui/Pagination';
import { ArticleCard } from '../components/ui/ArticleCard';
import { EmptyState } from '../components/ui/EmptyState';
import { NEWS } from '../data/content/news';
import { formatYear, cx } from '../lib/format';
import { paginate } from '../lib/filters';

const CATS = ['All', 'Automotive', 'Marine', 'Company'] as const;
const PAGE = 6;

export default function News() {
  const [params, setParams] = useSearchParams();
  const category = CATS.includes(params.get('category') as never) ? (params.get('category') as (typeof CATS)[number]) : 'All';
  const year = params.get('year') ?? 'all';
  const page = Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1);
  const years = useMemo(() => [...new Set(NEWS.map((n) => formatYear(n.date)))].sort().reverse(), []);
  const list = useMemo(() => [...NEWS].filter((n) => (category === 'All' || n.category === category) && (year === 'all' || formatYear(n.date) === year)).sort((a, b) => b.date.localeCompare(a.date)), [category, year]);
  const pg = paginate(list, page, PAGE);
  const set = (next: { category?: string; year?: string; page?: number }) => {
    const p = new URLSearchParams();
    const c = next.category ?? category; const y = next.year ?? year;
    if (c !== 'All') p.set('category', c); if (y !== 'all') p.set('year', y); if ((next.page ?? 1) > 1) p.set('page', String(next.page));
    setParams(p);
  };
  return (
    <>
      <Seo title="News" description="Product launches, events and company news from Sonvera Audio." />
      <PageHero eyebrow="News" title="News" lead="Product launches, events and company updates." crumbs={[{ label: 'Home', to: '/' }, { label: 'News' }]} />
      <section className="container-x py-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {CATS.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => set({ category: c })} className={cx('min-h-[44px] rounded-full border px-5 text-sm', category === c ? 'border-accent bg-accent text-ink' : 'border-line hover:border-accent')}>{c}</button>)}
          </div>
          <div className="flex items-center gap-3"><label htmlFor="news-year" className="text-sm text-mist">Archive</label>
            <select id="news-year" className="field !min-h-[44px] !w-auto !py-2" value={year} onChange={(e) => set({ year: e.target.value })}><option value="all">All years</option>{years.map((y) => <option key={y} value={y}>{y}</option>)}</select></div>
        </div>
        <p role="status" className="mt-6 text-sm text-mist">{list.length} {list.length === 1 ? 'article' : 'articles'}</p>
        {list.length === 0 ? <div className="mt-8"><EmptyState title="No articles match">Try another category or year.</EmptyState></div> : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{pg.items.map((n, i) => <li key={n.slug}><ArticleCard to={`/news/${n.slug}`} title={n.title} date={n.date} tag={n.category} excerpt={n.excerpt} palette={n.palette} seed={i + pg.page * 7} level={2} /></li>)}</ul>
        )}
        <div className="mt-12"><Pagination page={pg.page} pages={pg.pages} onChange={(n) => set({ page: n })} /></div>
        <p className="mt-10 text-sm text-mist">Looking for guides? <Link to="/blog" className="text-accent underline">Read the blog</Link>.</p>
      </section>
    </>
  );
}
