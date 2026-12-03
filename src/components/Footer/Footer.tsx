import { Link } from 'react-router-dom';
import { FOOTER_CARE, FOOTER_COMPANY, FOOTER_LEGAL, FOOTER_QUICK, MARINE_LINKS } from '../../data/navigation';
import { Logo } from '../ui/Icons';
import { Newsletter } from '../ui/Newsletter';

const AUTO_CATS = [['DSP Amplifiers', 'auto-dsp-amplifiers'], ['Amplifiers', 'auto-amplifiers'], ['Processors', 'auto-processors'], ['Speakers', 'auto-speakers'], ['Subwoofers', 'auto-subwoofers'], ['Subwoofer Boxes', 'auto-subwoofer-boxes'], ['Accessories', 'auto-accessories'], ['Merchandising', 'auto-merchandising']];
const MARINE_CATS = [['Speakers', 'marine-speakers'], ['Subwoofers', 'marine-subwoofers'], ['Amplifiers', 'marine-amplifiers'], ['Source Units', 'marine-source-units'], ['Accessories', 'marine-accessories']];
export const FOOTER_COLLECTION_SLUGS = [...AUTO_CATS, ...MARINE_CATS].map((c) => c[1]);

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h2 className="mb-4 font-sans !text-xs !font-semibold !normal-case tracking-[0.2em] text-mist uppercase">{title}</h2><ul className="space-y-0.5 text-sm">{children}</ul></div>;
}
const L = ({ to, children }: { to: string; children: React.ReactNode }) => <li><Link to={to} className="inline-flex min-h-[44px] items-center text-snow/85 hover:text-accent md:min-h-[36px]">{children}</Link></li>;

export function Footer() {
  return (
    <footer className="site-footer mt-auto border-t border-line bg-surface">
      <div className="container-x grid gap-12 py-14 lg:grid-cols-[1.1fr_2fr]">
        <div>
          <Logo />
          <h2 className="mt-8 text-3xl">Be the first to know</h2>
          <p className="mb-5 mt-2 max-w-md text-sm text-mist">New products, firmware and events, a few times a year.</p>
          <Newsletter id="footer-newsletter" />
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 xl:grid-cols-5">
          <Col title="Automotive">{AUTO_CATS.map(([t, s]) => <L key={s} to={`/collections/${s}`}>{t}</L>)}</Col>
          <Col title="Marine">{MARINE_LINKS.map((l) => <L key={l.to} to={l.to}>{l.label}</L>)}{MARINE_CATS.slice(0, 2).map(([t, s]) => <L key={s} to={`/collections/${s}`}>{t}</L>)}</Col>
          <Col title="Customer care">{FOOTER_CARE.map((l) => <L key={l.to} to={l.to}>{l.label}</L>)}</Col>
          <Col title="Quick links">{FOOTER_QUICK.map((l) => <L key={l.to} to={l.to}>{l.label}</L>)}</Col>
          <Col title="Company">{FOOTER_COMPANY.map((l) => <L key={l.to} to={l.to}>{l.label}</L>)}</Col>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sonvera Audio. A fictional brand created for a demonstration website; it is not affiliated with any real audio company.</p>
          <ul className="flex flex-wrap gap-x-5">{FOOTER_LEGAL.map((l) => <li key={l.to}><Link to={l.to} className="inline-flex min-h-[44px] items-center hover:text-snow md:min-h-[36px]">{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  );
}
