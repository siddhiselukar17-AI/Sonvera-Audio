import type { ReactNode } from 'react';
import { Breadcrumb, type Crumb } from './Breadcrumb';
import { ScenicArt } from '../ProductArt/ScenicArt';

export function PageHero({ eyebrow, title, lead, crumbs, art, children }: { eyebrow?: string; title: string; lead?: string; crumbs?: Crumb[]; art?: 'automotive' | 'marine' | 'studio'; children?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line">
      {art && <ScenicArt variant={art} className="absolute inset-0 -z-10 h-full w-full opacity-70" />}
      {art && <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/20 via-ink/40 to-ink print:hidden" aria-hidden="true" />}
      <div className="container-x pb-14 pt-10 md:pb-20 md:pt-14">
        {crumbs && <div className="mb-8"><Breadcrumb items={crumbs} /></div>}
        {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
        <h1 className="h-display max-w-5xl anim-fade-up">{title}</h1>
        {lead && <p className="lead mt-6">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
