import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { ArticleArt } from '../components/ui/ArticleArt';
import { ArticleCard } from '../components/ui/ArticleCard';
import { BLOG } from '../data/content/blog';
import { formatDate } from '../lib/format';
import NotFound from './NotFound';

export default function BlogArticle() {
  const { slug } = useParams();
  const b = BLOG.find((x) => x.slug === slug);
  if (!b) return <NotFound />;
  const more = BLOG.filter((x) => x.slug !== b.slug && x.tag === b.tag).concat(BLOG.filter((x) => x.slug !== b.slug && x.tag !== b.tag)).slice(0, 3);
  return (
    <>
      <Seo title={b.title} description={b.excerpt} />
      <article>
        <div className="container-x pt-8"><Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Blog', to: '/blog' }, { label: b.title }]} /></div>
        <header className="container-x pt-10"><p className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.18em]"><span className="text-accent">{b.tag}</span><time dateTime={b.date} className="text-mist">{formatDate(b.date)}</time><span className="text-mist">{b.readMinutes} min read</span></p><h1 className="h-display mt-4 max-w-4xl text-[clamp(2.2rem,5.5vw,4.5rem)]">{b.title}</h1><p className="lead mt-5">By {b.author}. {b.excerpt}</p></header>
        <div className="container-x mt-10"><div className="aspect-[21/9] overflow-hidden rounded-3xl border border-line"><ArticleArt palette={b.palette} seed={b.title.length} className="h-full w-full" /></div></div>
        <div className="container-x py-12"><div className="max-w-2xl space-y-8 text-lg">{b.body.map((s, i) => <section key={i}>{s.heading && <h2 className="text-3xl">{s.heading}</h2>}<p className="mt-3 text-snow/90">{s.text}</p></section>)}</div><p className="mt-10"><Link to="/blog" className="text-accent underline">← All posts</Link></p></div>
      </article>
      <section className="border-t border-line bg-surface py-14"><div className="container-x"><h2 className="h-section">Keep reading</h2><ul className="mt-8 grid gap-5 md:grid-cols-3">{more.map((r, k) => <li key={r.slug}><ArticleCard to={`/blog/${r.slug}`} title={r.title} date={r.date} tag={r.tag} excerpt={r.excerpt} palette={r.palette} seed={k + 5} /></li>)}</ul></div></section>
    </>
  );
}
