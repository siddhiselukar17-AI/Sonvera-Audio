import { Link } from 'react-router-dom';
import { memo } from 'react';
import type { Product } from '../../types';
import { ProductArt } from '../ProductArt/ProductArt';
import { cx } from '../../lib/format';

function ProductCardBase({ product, className, level = 3 }: { product: Product; className?: string; level?: 2 | 3 }) {
  const p = product;
  const H = level === 2 ? 'h2' : 'h3';
  return (
    <article className={cx('group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 hover:border-accent/60', className)}>
      <div className="aspect-[4/3] overflow-hidden bg-raise">
        <ProductArt kind={p.art.kind} palette={p.art.palette} seed={p.art.seed} title={`${p.name} illustration`} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="eyebrow !tracking-[0.16em]">{p.series ?? p.categoryTitle}</p>
        <H className="h-card !normal-case"><Link to={`/product/${p.slug}`} className="after:absolute after:inset-0 after:content-['']">{p.name}</Link></H>
        <p className="text-sm text-mist">{p.tagline}</p>
        <p className="mt-auto pt-3 text-xs uppercase tracking-widest text-mist/80">{p.sku}</p>
      </div>
    </article>
  );
}
export const ProductCard = memo(ProductCardBase);
