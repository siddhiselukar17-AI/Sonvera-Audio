import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ArticleArt } from '../components/ui/ArticleArt';
import { ArticleCard } from '../components/ui/ArticleCard';
import { NEWS } from '../data/content/news';
import { formatDate } from '../lib/format';
import NotFound from './NotFound';

export default function NewsArticle() {
  const { slug } = useParams();
  const sorted = [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
  const i = sorted.findIndex((n) => n.slug === slug);
  if (i < 0) return <NotFound />;
  const n = sorted[i]; const newer = sorted[i - 1]; const older = sorted[i + 1];
  const related = sorted.filter((x) => x.category === n.category && x.slug !== n.slug).slice(0, 3);
  return (
    <>
      <Seo title={n.title} description={n.excerpt} />
      <article>
        <div className="container-x pt-8"><Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'News', to: '/news' }, { label: n.title }]} /></div>
        <header className="container-x pt-10"><p className="flex items-center gap-4 text-xs uppercase tracking-[0.18em]"><Link to={`/news?category=${n.category}`} className="text-accent hover:underline">{n.category}</Link><time dateTime={n.date} className="text-mist">{formatDate(n.date)}</time></p><h1 className="h-display mt-4 max-w-4xl text-[clamp(2.2rem,5.5vw,4.5rem)]">{n.title}</h1><p className="lead mt-5">{n.excerpt}</p></header>
        <div className="container-x mt-10"><div className="aspect-[21/9] overflow-hidden rounded-3xl border border-line"><ArticleArt palette={n.palette} seed={sorted.length - i} className="h-full w-full" /></div></div>
        <div className="container-x py-12"><div className="max-w-2xl space-y-6 text-lg text-snow/90">{n.body.map((p, k) => <p key={k}>{p}</p>)}</div></div>
        <nav aria-label="More articles" className="container-x flex flex-wrap justify-between gap-4 border-t border-line py-8 text-sm">
          {newer ? <Link to={`/news/${newer.slug}`} className="min-h-[44px] text-mist hover:text-accent">← Newer: {newer.title}</Link> : <span />}
          {older ? <Link to={`/news/${older.slug}`} className="min-h-[44px] text-mist hover:text-accent">Older: {older.title} →</Link> : <span />}
        </nav>
      </article>
      {related.length > 0 && <section className="border-t border-line bg-surface py-14"><div className="container-x"><h2 className="h-section">Related news</h2><ul className="mt-8 grid gap-5 md:grid-cols-3">{related.map((r, k) => <li key={r.slug}><ArticleCard to={`/news/${r.slug}`} title={r.title} date={r.date} tag={r.category} excerpt={r.excerpt} palette={r.palette} seed={k + 2} /></li>)}</ul></div></section>}
    </>
  );
}
