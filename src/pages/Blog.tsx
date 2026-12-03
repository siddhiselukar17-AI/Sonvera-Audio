import { useMemo, useState } from 'react';
import { Seo } from '../components/ui/Seo';
import { PageHero } from '../components/ui/PageHero';
import { ArticleCard } from '../components/ui/ArticleCard';
import { BLOG } from '../data/content/blog';
import { cx } from '../lib/format';

export default function Blog() {
  const tags = useMemo(() => ['All', ...new Set(BLOG.map((b) => b.tag))], []);
  const [tag, setTag] = useState('All');
  const list = [...BLOG].filter((b) => tag === 'All' || b.tag === tag).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Seo title="Blog" description="Guides, technology explainers and stories from the Sonvera team." />
      <PageHero eyebrow="Blog" title="Blog" lead="Guides, technology explainers and stories from the Sonvera team." crumbs={[{ label: 'Home', to: '/' }, { label: 'Blog' }]} />
      <section className="container-x py-12">
        <div role="group" aria-label="Filter by topic" className="flex flex-wrap gap-2">{tags.map((t) => <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={cx('min-h-[44px] rounded-full border px-5 text-sm', tag === t ? 'border-accent bg-accent text-ink' : 'border-line hover:border-accent')}>{t}</button>)}</div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map((b, i) => <li key={b.slug}><ArticleCard to={`/blog/${b.slug}`} title={b.title} date={b.date} tag={`${b.tag} · ${b.readMinutes} min`} excerpt={b.excerpt} palette={b.palette} seed={i + 40} level={2} /></li>)}</ul>
      </section>
    </>
  );
}
