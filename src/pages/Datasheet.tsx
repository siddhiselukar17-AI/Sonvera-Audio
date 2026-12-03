import { Link, useParams } from 'react-router-dom';
import { Seo } from '../components/ui/Seo';
import { Button } from '../components/ui/Button';
import { PrintIcon } from '../components/ui/Icons';
import { ProductArt } from '../components/ProductArt/ProductArt';
import { useCatalogue } from '../data/CatalogueContext';
import NotFound from './NotFound';

/** Printable specification sheet. "Print / save as PDF" uses the browser's print dialog. */
export default function Datasheet() {
  const { slug } = useParams();
  const cat = useCatalogue();
  const p = slug ? cat.bySlug.get(slug) : undefined;
  if (!p) return <NotFound />;
  return (
    <>
      <Seo title={`${p.name} specification sheet`} description={p.summary} />
      <div className="container-x py-10">
        <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link to={`/product/${p.slug}`} className="text-sm text-mist underline underline-offset-4 hover:text-accent">← Back to {p.name}</Link>
          <Button onClick={() => window.print()}><PrintIcon width={18} height={18} />Print / save as PDF</Button>
        </div>
        <article className="print-sheet rounded-3xl border border-line bg-surface p-6 md:p-10">
          <header className="flex flex-wrap items-start justify-between gap-6 border-b border-line pb-6">
            <div><p className="eyebrow">Sonvera Audio · specification sheet</p><h1 className="mt-2 text-5xl">{p.name}</h1><p className="mt-2 text-mist">{p.tagline}</p><p className="mt-1 text-sm text-mist">SKU {p.sku}</p></div>
            <div className="h-32 w-44 overflow-hidden rounded-xl border border-line"><ProductArt kind={p.art.kind} palette={p.art.palette} seed={p.art.seed} className="h-full w-full" title="" /></div>
          </header>
          <p className="mt-6 max-w-3xl">{p.summary}</p>
          {p.specGroups.length === 0 && <p className="mt-6 text-mist">This item has no technical specification table.</p>}
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {p.specGroups.map((g) => (
              <section key={g.title}><h2 className="mb-2 text-2xl">{g.title}</h2>
                <table className="w-full border-collapse text-sm"><tbody>{g.rows.map((r) => <tr key={r.label} className="border-b border-line"><th scope="row" className="w-1/2 py-2 pr-3 text-left font-normal text-mist">{r.label}</th><td className="py-2">{r.value}</td></tr>)}</tbody></table>
              </section>
            ))}
          </div>
          {p.compat.length > 0 && <section className="mt-8"><h2 className="mb-2 text-2xl">Compatibility</h2><ul className="list-disc pl-5">{p.compat.map((c) => <li key={c}>{c}</li>)}</ul></section>}
          <footer className="mt-10 border-t border-line pt-4 text-xs text-mist">Sonvera Audio is a fictional demonstration brand. Values are for demonstration only and are subject to change.</footer>
        </article>
      </div>
    </>
  );
}
