import { useState } from 'react';
import { ICONIC_HOTSPOTS } from '../../data/content/site';
import { ProductArt } from '../ProductArt/ProductArt';
import { cx } from '../../lib/format';

const POS: [number, number][] = [[50, 50], [38, 38], [62, 38], [72, 60], [28, 62], [50, 22], [50, 82], [79, 72]];

/** Interactive numbered hotspots over an original marine subwoofer illustration. */
export function Hotspots() {
  const [active, setActive] = useState(1);
  const item = ICONIC_HOTSPOTS.find((h) => h.n === active)!;
  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
      <div className="relative mx-auto aspect-[4/3] w-full max-w-xl overflow-hidden rounded-3xl border border-line">
        <ProductArt kind="subwoofer" palette={5} seed={42} className="h-full w-full" title="Marine subwoofer with numbered design details" />
        {ICONIC_HOTSPOTS.map((h, i) => (
          <button key={h.n} type="button" aria-label={`Detail ${h.n}: ${h.title}`} aria-pressed={active === h.n} onClick={() => setActive(h.n)} style={{ left: `${POS[i][0]}%`, top: `${POS[i][1]}%` }}
            className={cx('absolute grid h-8 w-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border text-xs font-semibold transition-all sm:h-11 sm:w-11 sm:text-sm', active === h.n ? 'scale-110 border-accent bg-accent text-ink' : 'border-snow/50 bg-ink/70 text-snow hover:border-accent')}>{h.n}</button>
        ))}
      </div>
      <div aria-live="polite" className="rounded-3xl border border-line bg-surface p-8">
        <p className="eyebrow">Detail {item.n} of {ICONIC_HOTSPOTS.length}</p>
        <h3 className="mt-3 text-4xl">{item.title}</h3>
        <p className="lead mt-4">{item.text}</p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Choose a detail">
          {ICONIC_HOTSPOTS.map((h) => <button key={h.n} type="button" onClick={() => setActive(h.n)} aria-label={h.title} className={cx('h-11 w-11 rounded-full border text-sm', active === h.n ? 'border-accent bg-accent text-ink' : 'border-line hover:border-accent')}>{h.n}</button>)}
        </div>
      </div>
    </div>
  );
}
