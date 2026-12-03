/**
 * Dev-only generator (npm run catalogue).
 *
 * Reads the research folder as REFERENCE DATA for shape only: the taxonomy, which
 * collections exist, which filters each collection uses, and which products have
 * specification tables. Everything that ships (names, copy, numbers, SKUs, art
 * parameters, series names) is original and fictional, generated deterministically
 * from a seeded RNG. No reference product name, text or number is copied.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { ArtKind, Collection, Division, FacetDef, FacetKey, Product, ProductFacets, SpecGroup, Technology } from '../src/types';

const RESEARCH = path.resolve(import.meta.dirname, '../../research');
const OUT = path.resolve(import.meta.dirname, '../src/data/generated');

interface RProduct { url: string; name: string; breadcrumb: string[]; specs: Record<string, unknown>; subtitle_parts?: string[] }
interface RCollection { url: string; filters: { name: string | null }[] }

const rProducts: RProduct[] = JSON.parse(fs.readFileSync(path.join(RESEARCH, 'products/products.json'), 'utf8'));
const rCollections: RCollection[] = JSON.parse(fs.readFileSync(path.join(RESEARCH, 'collections/collections.json'), 'utf8'));

/* ---------- seeded rng ---------- */
function hash(s: string) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rng(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
type R = () => number;
const pick = <T,>(r: R, a: T[]): T => a[Math.floor(r() * a.length)];
const between = (r: R, lo: number, hi: number, step = 1) => Math.round((lo + r() * (hi - lo)) / step) * step;
const fix = (n: number, d = 1) => Number(n.toFixed(d));
const mm = (inch: number) => Math.round(inch * 25.4);

/* ---------- original brand vocabulary ---------- */
const SERIES: Record<string, { name: string; slug: string; palette: number; pitch: string }> = {
  Thesis: { name: 'Zenith', slug: 'zenith', palette: 0, pitch: 'our no-compromise reference line' },
  Voce: { name: 'Aria', slug: 'aria', palette: 1, pitch: 'refined, detail-first high-end performance' },
  'Voce II': { name: 'Aria II', slug: 'aria-ii', palette: 1, pitch: 'the second generation of our detail-first high-end line' },
  Prima: { name: 'Lumen', slug: 'lumen', palette: 2, pitch: 'accessible, clean sound that upgrades any system' },
  Forza: { name: 'Vector', slug: 'vector', palette: 3, pitch: 'amplifiers with a built-in digital processing core' },
  SR: { name: 'Strata', slug: 'strata', palette: 4, pitch: 'compact, efficient power for every install' },
  Bit: { name: 'Pulse', slug: 'pulse', palette: 3, pitch: 'high-resolution signal processors' },
  Armonia: { name: 'Cadenza', slug: 'cadenza', palette: 5, pitch: 'marine-grade source units' },
};
const SERIES_BY_NAME = Object.fromEntries(Object.values(SERIES).map((s) => [s.name, s]));
const SER_BY_SLUG: Record<string, string> = { thesis: 'zenith', 'voce-ii': 'aria-ii', voce: 'aria', prima: 'lumen', forza: 'vector', sr: 'strata', bit: 'pulse', armonia: 'cadenza' };

type CatKey = 'speakers' | 'subwoofers' | 'subwoofer-boxes' | 'amplifiers' | 'dsp-amplifiers' | 'processors' | 'accessories' | 'merchandising' | 'source-units';
const CAT_TITLES: Record<CatKey, string> = {
  speakers: 'Speakers', subwoofers: 'Subwoofers', 'subwoofer-boxes': 'Subwoofer Boxes', amplifiers: 'Amplifiers',
  'dsp-amplifiers': 'DSP Amplifiers', processors: 'Processors', accessories: 'Accessories', merchandising: 'Merchandising', 'source-units': 'Source Units',
};
const CAT_ART: Record<CatKey, ArtKind> = { speakers: 'speaker', subwoofers: 'subwoofer', 'subwoofer-boxes': 'box', amplifiers: 'amp', 'dsp-amplifiers': 'dsp', processors: 'processor', accessories: 'kit', merchandising: 'apparel', 'source-units': 'source' };
const CORE = new Set<CatKey>(['speakers', 'subwoofers', 'subwoofer-boxes', 'amplifiers', 'dsp-amplifiers', 'processors', 'source-units']);
const SUB_TITLES: Record<string, string> = {
  cables: 'Cables', interfaces: 'Interfaces', others: 'Installation Extras', 'remote-controller': 'Remote Controllers', 'sound-tuning-tools': 'Sound Tuning Tools',
  'speaker-grilles': 'Speaker Grilles', 'speaker-mounts': 'Speaker Mounts', 'speaker-wire': 'Speaker Wire Adapters', 'streaming-device': 'Streaming Devices', 't-harness': 'T-Harnesses', provided: 'Provided Items',
};
const SUB_ART: Record<string, ArtKind> = { cables: 'cable', interfaces: 'processor', others: 'kit', 'remote-controller': 'remote', 'sound-tuning-tools': 'processor', 'speaker-grilles': 'grille', 'speaker-mounts': 'ring', 'speaker-wire': 'cable', 'streaming-device': 'source', 't-harness': 'harness', provided: 'kit' };
const CAT_BLURB: Record<CatKey, string> = {
  speakers: 'Tweeters, midranges, woofers, coaxials and component kits tuned for a wide, focused soundstage.',
  subwoofers: 'Low-distortion drivers that add depth and weight without smearing the midrange.',
  'subwoofer-boxes': 'Tuned enclosures and active bass boxes that bring clean low end to compact spaces.',
  amplifiers: 'Efficient, stable power with generous headroom, from compact mono blocks to multichannel designs.',
  'dsp-amplifiers': 'Amplifiers with an integrated processing core for precise time alignment and equalisation.',
  processors: 'High-resolution signal processors that tie a whole system together.',
  accessories: 'Harnesses, cables, adapters, remotes and mounting parts that make an install clean and reversible.',
  merchandising: 'Apparel and display items for fans, installers and showrooms.',
  'source-units': 'Marine-grade source units with streaming and simple zone control.',
};
const SUB_BLURB: Record<string, string> = {
  cables: 'Link, power and interconnect cables for tidy, low-noise installs.', interfaces: 'Interfaces that keep factory controls and displays working.', others: 'Install extras and vehicle kits that do not fit elsewhere.',
  'remote-controller': 'Wired and wireless controllers for volume, source and presets.', 'sound-tuning-tools': 'Tools for measuring and tuning a system.', 'speaker-grilles': 'Protective grilles sized for each driver.',
  'speaker-mounts': 'Vehicle-specific rings and brackets for a factory-grade fit.', 'speaker-wire': 'Plug-and-play adapters that keep the factory connector.', 'streaming-device': 'Bluetooth and streaming add-ons for older systems.', 't-harness': 'Vehicle-specific T-harnesses for plug-and-play installs.', provided: 'Items provided with Sonvera amplifiers.',
};

/* ---------- taxonomy of each research product ---------- */
interface Tax { division: Division; cat: CatKey; series: string | null; sub: string | null }
const SUBMAP: Record<string, string> = { 'T-Harness': 't-harness', 'Speaker Mount': 'speaker-mounts', Cables: 'cables', 'Speaker Wire': 'speaker-wire', 'Speaker Grilles': 'speaker-grilles', 'Remote-Controller': 'remote-controller', Interfaces: 'interfaces', Others: 'others', Provided: 'others', 'Sound Tuning Tools': 'sound-tuning-tools', 'Streaming Device': 'streaming-device' };
const CATMAP: Record<string, CatKey> = { Speakers: 'speakers', Subwoofers: 'subwoofers', 'Subwoofer Box': 'subwoofer-boxes', Amplifiers: 'amplifiers', 'DSP Amps': 'dsp-amplifiers', Processors: 'processors', Accessories: 'accessories', Merchandising: 'merchandising', 'Source Units': 'source-units' };
function taxonomy(p: RProduct): Tax {
  const bc = p.breadcrumb;
  if (!bc.length) return { division: 'automotive', cat: 'accessories', series: null, sub: 'speaker-mounts' }; // vehicle-specific speaker kits (page title could not be read)
  const parts = bc.slice(1, -1);
  const marine = parts[0] === 'Marine';
  const rest = marine ? parts.slice(1) : parts;
  const head = rest[0];
  const division: Division = marine ? 'marine' : 'automotive';
  if (head === 'Other Products') return { division, cat: 'accessories', series: null, sub: 'others' };
  const cat = CATMAP[head] ?? 'accessories';
  if (cat === 'accessories') return { division, cat, series: null, sub: SUBMAP[rest[1]] ?? null };
  return { division, cat, series: SERIES[rest[1]] ? rest[1] : null, sub: null };
}

/* ---------- collections ---------- */
const CAT_RAW: [string, CatKey][] = [['dsp-amplifiers', 'dsp-amplifiers'], ['dsp-amplifier', 'dsp-amplifiers'], ['subwoofer-box', 'subwoofer-boxes'], ['subwoofers', 'subwoofers'], ['subwoofer', 'subwoofers'], ['speakers', 'speakers'], ['amplifiers', 'amplifiers'], ['amplifier', 'amplifiers'], ['processors', 'processors'], ['accessories', 'accessories'], ['source-units', 'source-units'], ['merchandising', 'merchandising']];
const FACET_LABELS: Record<string, [FacetKey, string]> = { 'class[]': ['class', 'Circuit class'], 'rms[]': ['rms', 'Power RMS'], 'size[]': ['size', 'Size'], 'impedance[]': ['impedance', 'Impedance'], 'product_type[]': ['productType', 'Product type'] };
interface CollDef { id: string; division: Division; cat: CatKey | null; rest: string | null; facets: FacetDef[]; special?: string }
const collDefs: CollDef[] = [];
for (const c of rCollections) {
  const raw = c.url.split('/collections/')[1].replace(/\/$/, '');
  const facets: FacetDef[] = []; const seen = new Set<FacetKey>();
  for (const f of c.filters) { const m = f.name ? FACET_LABELS[f.name] : undefined; if (m && !seen.has(m[0])) { seen.add(m[0]); facets.push({ key: m[0], label: m[1] }); } }
  if (raw === 'marine') { collDefs.push({ id: 'marine-range', division: 'marine', cat: null, rest: null, facets, special: 'marine-range' }); continue; }
  if (raw === 'other-products') { collDefs.push({ id: 'miscellaneous', division: 'automotive', cat: null, rest: null, facets, special: 'miscellaneous' }); continue; }
  const marine = raw.startsWith('marine-'); const body = raw.replace(/^(car|marine)-/, '');
  const hit = CAT_RAW.find(([k]) => body === k || body.startsWith(k + '-'));
  if (!hit) throw new Error('unmapped collection ' + raw);
  let rest: string | null = body === hit[0] ? null : body.slice(hit[0].length + 1);
  if (rest) rest = SER_BY_SLUG[rest] ?? (rest === 'speaker-support' ? 'speaker-mounts' : rest);
  collDefs.push({ id: `${marine ? 'marine' : 'auto'}-${hit[1]}${rest ? '-' + rest : ''}`, division: marine ? 'marine' : 'automotive', cat: hit[1], rest, facets });
}
if (collDefs.length !== 51) throw new Error('expected 51 collections, got ' + collDefs.length);
const collIds = new Set(collDefs.map((c) => c.id));
// the seven collections that are empty on the reference site stay empty (routable, hidden from menus)
const EMPTY_IDS = new Set(['auto-accessories-provided', 'auto-amplifiers-accessories', 'auto-dsp-amplifiers-accessories', 'auto-dsp-amplifiers-lumen', 'auto-processors-accessories', 'marine-range', 'miscellaneous']);

/* ---------- generators ---------- */
const used = new Set<string>();
const unique = (n: string) => { let x = n, i = 2; while (used.has(x)) x = `${n}-${i++}`; used.add(x); return x; };
const MAKES = ['BMW', 'Audi', 'Mercedes-Benz', 'Volkswagen', 'Toyota', 'Ford', 'Hyundai / Kia', 'Opel', 'Renault', 'Peugeot', 'Fiat', 'Honda', 'Nissan', 'Mazda', 'Volvo', 'Skoda', 'Seat', 'Citroen', 'Jeep', 'Land Rover'];
const row = (label: string, value: string) => ({ label, value });
function dims(r: R, a: [number, number], b: [number, number], c: [number, number], d?: [number, number]): SpecGroup {
  const rows = [row('Dimension A', `${between(r, a[0], a[1])} mm`), row('Dimension B', `${between(r, b[0], b[1])} mm`), row('Dimension C', `${between(r, c[0], c[1])} mm`)];
  if (d) rows.push(row('Dimension D', `${between(r, d[0], d[1])} mm`));
  return { title: 'Dimensions', rows };
}
function detectType(p: RProduct): string {
  const t = ((p.subtitle_parts?.[0] ?? '') + ' ' + p.name).toLowerCase();
  if (/tweeter/.test(t)) return 'Tweeter'; if (/coax/.test(t)) return 'Coaxial'; if (/mid/.test(t)) return 'Midrange'; if (/woofer/.test(t)) return 'Woofer';
  if (/kit|component/.test(t)) return 'Component kit'; return '';
}

const TECHS: Record<string, Technology[]> = {
  Zenith: [{ title: 'Carbon-weave cone', text: 'A stiff, light cone that stays pistonic well past the crossover point.' }, { title: 'Vented motor', text: 'Airflow through the magnet system lowers distortion at high excursion.' }, { title: 'Reference crossover network', text: 'Matched components keep phase tight across the whole passband.' }],
  Aria: [{ title: 'Hybrid fibre cone', text: 'A damped cone blend that keeps vocals natural at any volume.' }, { title: 'Soft-dome diaphragm', text: 'A coated textile dome with smooth, fatigue-free highs.' }],
  'Aria II': [{ title: 'Revised motor geometry', text: 'A refined magnet gap delivers more control for the same size.' }, { title: 'Damped basket', text: 'A rigid, non-resonant frame keeps colouration out of the sound.' }],
  Lumen: [{ title: 'Any-fit faceplate', text: 'A flexible mounting face that adapts to many door shapes.' }, { title: 'Efficient motor', text: 'High sensitivity makes small amplifiers feel bigger.' }],
  Vector: [{ title: 'Integrated DSP core', text: 'Time alignment and 31-band equalisation without a separate box.' }, { title: 'Low-noise class D stage', text: 'A clean switching stage with a quiet noise floor.' }],
  Strata: [{ title: 'Compact thermal design', text: 'A slim heatsink that runs cool in tight installs.' }, { title: 'Wide-range stability', text: 'Stable into low impedances for flexible system design.' }],
  Pulse: [{ title: 'High-resolution conversion', text: '24-bit, 96 kHz processing from input to output.' }, { title: 'Auto-calibration', text: 'Measure and correct a cabin in a few steps.' }],
  Cadenza: [{ title: 'Sealed marine housing', text: 'Built to shrug off spray, salt and sun.' }],
};
const MARINE_TECH: Technology = { title: 'Salt-fog validated build', text: 'Components and finishes are tested for long exposure to salt air.' };

interface Gen { name: string; tagline: string; art: ArtKind; groups: SpecGroup[]; facets: ProductFacets; compat: string[] }

function genSpeaker(r: R, p: RProduct, ser: string, marine: boolean, eng: boolean): Gen {
  const type = detectType(p) || pick(r, ['Woofer', 'Tweeter', 'Coaxial', 'Midrange', 'Component kit']);
  const sizePool: Record<string, number[]> = { Tweeter: [1, 1.1, 1.5], Midrange: [2, 3, 4], Woofer: [5, 6.5, 8], Coaxial: [4, 5, 6.5, 8.8], 'Component kit': [4, 5, 6.5] };
  const size = pick(r, sizePool[type] ?? [5]);
  const imp = type === 'Tweeter' ? pick(r, ['4 Ω', '8 Ω']) : pick(r, ['2 Ω', '4 Ω', '4 Ω']);
  const rms = type === 'Tweeter' ? between(r, 40, 120, 5) : type === 'Midrange' ? between(r, 60, 140, 10) : between(r, 80, 280, 10);
  const code = { Tweeter: 'T', Midrange: 'M', Woofer: 'W', Coaxial: 'X', 'Component kit': 'K' }[type] ?? 'S';
  const name = unique(`${ser} ${marine ? 'M' : ''}${code}-${Math.round(mm(size) / 5) * 5}`);
  const groups: SpecGroup[] = [];
  if (eng) {
    groups.push({ title: 'Technical Specs', rows: [row('Nominal diameter', `${mm(size)} mm (${size} in)`), row('Impedance', imp), row('Power handling, RMS', `${rms} W`), row('Power handling, peak', `${rms * 2} W`), row('Sensitivity', `${fix(86 + r() * 8)} dB`), row('Frequency response', type === 'Tweeter' ? `${between(r, 1800, 3200, 100)} Hz - ${between(r, 21, 28)} kHz` : `${between(r, 45, 120)} Hz - ${between(r, 3, 8)} kHz`), row('Cone / diaphragm', pick(r, ['Woven fibre', 'Carbon-weave composite', 'Coated textile dome', 'Treated paper', 'Anodised aluminium'])), row('Surround', pick(r, ['Rubber', 'Butyl', 'Foam-backed rubber'])), row('Magnet', pick(r, ['Ferrite', 'Neodymium', 'High-flux ferrite']))] });
    if (type !== 'Tweeter') groups.push({ title: 'Electric-acoustic Specs', rows: [row('Fs', `${between(r, 50, 130)} Hz`), row('Re', `${fix(2.6 + r() * 2)} Ω`), row('Qts', `${fix(0.4 + r() * 0.5, 2)}`), row('Vas', `${fix(2 + r() * 14)} l`), row('Xmax', `${fix(2 + r() * 5)} mm`)] });
    groups.push({ title: 'General', rows: [row('Weight', `${fix(0.1 + size * 0.22 + r() * 0.4, 2)} kg`), row('Mounting depth', `${between(r, 30, 80)} mm`), row('Grille', pick(r, ['Included', 'Included', 'Sold separately']))] });
    groups.push(dims(r, [60, 220], [50, 200], [30, 90]));
    if (type === 'Component kit') groups.push({ title: 'Included accessories', rows: [row('In the box', '2 woofers, 2 tweeters, 2 passive crossovers, mounting hardware')] });
  }
  return { name, tagline: `${type} | ${mm(size)} mm (${size} in) | ${imp}`, art: type === 'Tweeter' ? 'tweeter' : type === 'Coaxial' ? 'coaxial' : 'speaker', groups, facets: { productType: type === 'Component kit' ? 'Kit' : type, size, impedance: imp, rms }, compat: [] };
}
function genSub(r: R, ser: string, marine: boolean, eng: boolean): Gen {
  const size = pick(r, [8, 10, 12]); const rms = between(r, 250, 900, 50); const imp = pick(r, ['2 Ω', '4 Ω', '2+2 Ω', '4+4 Ω']);
  const name = unique(`${ser} ${marine ? 'MB' : 'B'}-${Math.round(mm(size) / 5) * 5}`);
  const groups: SpecGroup[] = eng ? [
    { title: 'Technical Specs', rows: [row('Nominal diameter', `${mm(size)} mm (${size} in)`), row('Impedance', imp), row('Power handling, RMS', `${rms} W`), row('Power handling, peak', `${rms * 2} W`), row('Sensitivity', `${fix(86 + r() * 6)} dB`), row('Frequency response', `${between(r, 24, 38)} - ${between(r, 300, 500, 10)} Hz`), row('Voice coil diameter', `${pick(r, [50, 63, 75])} mm`), row('Cone', pick(r, ['Polypropylene', 'Carbon-weave composite', 'Treated paper'])), row('Xmax', `${fix(12 + r() * 12)} mm`)] },
    { title: 'Electric-acoustic Specs', rows: [row('Fs', `${between(r, 24, 42)} Hz`), row('Re', `${fix(2.8 + r() * 2.2)} Ω`), row('Le', `${fix(1.2 + r() * 2.5)} mH`), row('Qts', `${fix(0.3 + r() * 0.3, 2)}`), row('Vas', `${between(r, 20, 90)} l`), row('BL', `${fix(8 + r() * 8)} T·m`)] },
    { title: 'General', rows: [row('Weight', `${fix(size * 0.55 + r() * 1.5)} kg`), row('Recommended enclosure', `${between(r, 20, 60)} l sealed`)] },
    dims(r, [220, 340], [180, 320], [90, 160], [60, 110])] : [];
  return { name, tagline: `Subwoofer driver | ${rms} W RMS | ${mm(size)} mm (${size} in) | ${imp}`, art: 'subwoofer', groups, facets: { size, rms, impedance: imp }, compat: [] };
}
function genBox(r: R, ser: string, eng: boolean): Gen {
  const size = pick(r, [8, 10, 12]); const rms = between(r, 250, 800, 50); const active = r() > 0.5; const imp = pick(r, ['2 Ω', '4 Ω']);
  const name = unique(`${ser} BX-${Math.round(mm(size) / 5) * 5}${active ? 'A' : ''}`);
  const groups: SpecGroup[] = eng ? [
    { title: 'Technical Specs', rows: [row('Driver size', `${mm(size)} mm (${size} in)`), row('Type', active ? 'Active, built-in amplifier' : 'Passive loaded enclosure'), row('Loaded impedance', imp), row('Power handling, RMS', `${rms} W`), row('Enclosure volume', `${between(r, 12, 40)} l`), row('Tuning', pick(r, ['Sealed', 'Ported', 'Bandpass']))] },
    { title: 'General', rows: [row('Finish', pick(r, ['Black textured', 'Carpet wrapped', 'Slim shell'])), row('Weight', `${fix(4 + r() * 7)} kg`)] }, dims(r, [260, 420], [180, 320], [180, 320])] : [];
  return { name, tagline: `${active ? 'Active' : 'Passive'} subwoofer box | ${rms} W RMS | ${mm(size)} mm (${size} in)`, art: 'box', groups, facets: { size, rms, impedance: imp }, compat: [] };
}
function genAmp(r: R, ser: string, marine: boolean, dsp: boolean, eng: boolean): Gen {
  const ch = pick(r, [1, 2, 4, 5, 6]); const per = between(r, 60, ch === 1 ? 800 : 220, 10); const total = per * ch;
  const cls = dsp ? 'D-Class' : pick(r, ['D-Class', 'D-Class', 'AB-Class', 'ADC (Advanced D-Class)']);
  const name = unique(`${ser} ${marine ? 'MA' : dsp ? 'D' : 'A'}${ch}.${Math.round(total / 10) * 10}`);
  const groups: SpecGroup[] = eng ? [
    { title: 'Technical Specs', rows: [row('Channels', `${ch}`), row('Circuit class', cls), ...(ch > 1 ? [row('Power per channel, 4 Ω', `${per} W`)] : []), row('Power per channel, 2 Ω', `${Math.round(per * 1.6)} W`), row('Total power, RMS', `${total} W`), row('Signal-to-noise ratio', `${between(r, 95, 110)} dB`), row('THD + N', `${fix(0.02 + r() * 0.08, 2)} %`), row('Frequency response', '10 Hz - 30 kHz'), ...(dsp ? [row('DSP outputs', `${pick(r, [4, 6, 8])}`), row('Sample rate', '96 kHz / 24 bit'), row('Equaliser', '31 bands per output')] : [])] },
    { title: 'General', rows: [row('Operating voltage', '10.5 - 15.5 V'), row('Protection', 'Thermal, short-circuit, DC offset'), row('Weight', `${fix(1.2 + total / 450 + r(), 1)} kg`)] },
    dims(r, [160, 340], [150, 260], [40, 70])] : [];
  return { name, tagline: `${dsp ? 'DSP amplifier' : 'Amplifier'} | ${total} W total power | ${ch} ${ch === 1 ? 'channel' : 'channels'} | ${cls.split(' ')[0]}`, art: dsp ? 'dsp' : 'amp', groups, facets: { class: cls, rms: total }, compat: [] };
}
function genProcessor(r: R, ser: string, eng: boolean): Gen {
  const ins = pick(r, [8, 10, 12]); const outs = pick(r, [10, 12, 13]);
  const name = unique(`${ser} P${ins}`);
  const groups: SpecGroup[] = eng ? [{ title: 'Technical Specs', rows: [row('Inputs', `${ins}`), row('Outputs', `${outs}`), row('Conversion', '24 bit / 96 kHz'), row('Equaliser', '31 bands per channel'), row('Time alignment', `${between(r, 10, 20)} ms per channel`), row('Control', 'Companion app and remote')] }, { title: 'General', rows: [row('Weight', `${fix(0.6 + r() * 0.6, 2)} kg`)] }, dims(r, [120, 200], [90, 140], [30, 50])] : [];
  return { name, tagline: `Signal processor | ${ins} inputs / ${outs} outputs | 24 bit / 96 kHz`, art: 'processor', groups, facets: {}, compat: [] };
}
function genSource(r: R, ser: string, eng: boolean): Gen {
  const name = unique(`${ser} SU-${between(r, 1, 4)}`);
  const groups: SpecGroup[] = eng ? [{ title: 'Technical Specs', rows: [row('Zones', `${pick(r, [2, 4])}`), row('Streaming', 'Bluetooth, USB audio'), row('Outputs', `${pick(r, [2, 4])} line-level pairs`), row('Ingress protection', 'IP65 front panel')] }, { title: 'General', rows: [row('Operating voltage', '10.5 - 16 V'), row('Weight', `${fix(0.4 + r() * 0.5, 2)} kg`)] }] : [];
  return { name, tagline: 'Marine source unit | Bluetooth | multi-zone', art: 'source', groups, facets: {}, compat: [] };
}
let accN = 0;
const MAKE_RE = /^(bmw|audi|mercedes|merc|vw|golf|opel|toyota|ford|fiat|honda|nissan|mazda|volvo|skoda|seat|jeep|renault|peugeot|citroen|hyundai|kia)$/i;
function genAccessory(r: R, p: RProduct, sub: string, marine: boolean, hasSpecs: boolean): Gen {
  accN++; const n = String(accN).padStart(2, '0');
  const words = p.url.split('/product/')[1].replace(/\/$/, '').replace(/^\d+-\d+-/, '').split('-');
  const found = words.find((w) => MAKE_RE.test(w));
  const make = found ? found.replace(/^merc$/i, 'Mercedes-Benz').replace(/^vw$/i, 'Volkswagen').replace(/^./, (c) => c.toUpperCase()) : pick(r, MAKES);
  const tag = make.split(/[ /-]/)[0].toUpperCase().slice(0, 4);
  const year = between(r, 2005, 2022); const mmv = pick(r, [100, 130, 165, 200]); const sizeIn = fix(mmv / 25.4, 1);
  let name = '', tagline = ''; let compat: string[] = []; let rows: [string, string][] = [];
  const art: ArtKind = SUB_ART[sub] ?? 'kit';
  switch (sub) {
    case 't-harness': name = unique(`Fit Harness FH-${tag}-${n}`); tagline = `Plug-and-play T-harness | ${make} | from ${year}`; compat = [`${make} models from ${year}`, `${pick(r, ['Premium audio', 'Factory amplifier', 'Standard audio'])} systems`]; rows = [['Connector', `${pick(r, [24, 32, 38, 42])}-pin, pin-to-pin`], ['Length', `${between(r, 20, 90, 5)} cm`], ['Installation', 'No cutting or splicing']]; break;
    case 'speaker-mounts': name = unique(`Fit Ring FR-${tag}-${mmv}-${n}`); tagline = `Speaker adapter rings | ${make} | ${mmv} mm`; compat = [`${make} front or rear doors`, `Fits ${mmv} mm (${sizeIn} in) drivers`]; rows = [['Driver size', `${mmv} mm (${sizeIn} in)`], ['Material', pick(r, ['ABS', 'Glass-filled nylon'])], ['Pack', '2 pieces']]; break;
    case 'cables': name = unique(`Link Cable LC-${n}`); tagline = `Cable | ${pick(r, ['Link', 'Power', 'Control', 'Interconnect'])} | ${fix(0.5 + r() * 4.5)} m`; rows = [['Length', `${fix(0.5 + r() * 4.5)} m`], ['Connectors', 'Locking, gold-plated']]; break;
    case 'speaker-wire': name = unique(`Wire Adapter WA-${tag}-${n}`); tagline = `Speaker wire adapters | ${make} | 2 pcs`; compat = [`${make} factory speaker plugs`]; rows = [['Pack', '2 pieces'], ['Connection', 'Factory plug to speaker terminals']]; break;
    case 'speaker-grilles': name = unique(`Grille GR-${mmv}-${n}`); tagline = `Speaker grilles (pair) | ${mmv} mm (${sizeIn} in)`; compat = [`${mmv} mm woofers and coaxials`]; rows = [['Size', `${mmv} mm (${sizeIn} in)`], ['Finish', pick(r, ['Black metal', 'Brushed steel'])]]; break;
    case 'remote-controller': name = unique(`Remote RC-${n}`); tagline = `Remote controller | ${pick(r, ['Wired', 'Wireless', 'CAN-bus'])} | volume and presets`; rows = [['Controls', 'Master volume, sub level, presets'], ['Mounting', 'Dash or console']]; break;
    case 'interfaces': name = unique(`Interface IF-${n}`); tagline = `Interface | ${marine ? 'marine' : make} | keeps factory controls`; compat = marine ? ['Marine helm displays'] : [`${make} infotainment systems`]; rows = [['Connection', 'Plug and play'], ['Power', '12 V']]; break;
    case 'sound-tuning-tools': name = unique(`Tuning Kit TK-${n}`); tagline = 'Sound tuning tools | microphone and software'; rows = [['Contents', 'Measurement microphone, cable, software licence']]; break;
    case 'streaming-device': name = unique(`Stream Box SB-${n}`); tagline = 'Streaming device | Bluetooth | adds wireless audio'; rows = [['Wireless', 'Bluetooth 5, high-quality codecs'], ['Power', '12 V']]; break;
    default: name = unique(`Install Kit IK-${tag}-${n}`); tagline = `Installation kit | ${make}`; compat = [make]; rows = [['Contents', 'Brackets, harness, fixings'], ['Fit', `${make} models ${year} onwards`]];
  }
  return { name, tagline, art, groups: hasSpecs ? [{ title: 'General', rows: rows.map(([a, b]) => row(a, b)) }] : [], facets: {}, compat };
}
function genMerch(r: R, p: RProduct): Gen {
  const t = (p.url + ' ' + p.name).toLowerCase();
  const items: [RegExp, string, ArtKind][] = [[/flag|banner/, 'Showroom Banner Flag', 'flag'], [/jacket|softshell/, 'Softshell Jacket', 'apparel'], [/shirt|tee/, 'Logo T-Shirt', 'apparel'], [/\bcap\b|hat/, 'Logo Cap', 'apparel'], [/hood|sweat/, 'Hooded Sweatshirt', 'apparel'], [/key/, 'Metal Keyring', 'apparel'], [/bag|backpack/, 'Workshop Bag', 'apparel'], [/mug|cup|bottle/, 'Travel Bottle', 'apparel']];
  const hit = items.find(([re]) => re.test(t)) ?? ([/./, pick(r, ['Logo T-Shirt', 'Logo Cap', 'Hooded Sweatshirt', 'Workshop Bag']), 'apparel'] as [RegExp, string, ArtKind]);
  const colour = pick(r, ['Graphite', 'Copper', 'Sand', 'Midnight', 'Teal']); const size = pick(r, ['S', 'M', 'L', 'XL']);
  const sized = hit[2] === 'apparel' && /Jacket|Shirt|Sweatshirt/.test(hit[1]);
  const name = unique(`Sonvera ${hit[1]} ${colour}${sized ? ' ' + size : ''}`);
  return { name, tagline: `Merchandising | ${hit[1]} | ${colour}`, art: hit[2], groups: [], facets: {}, compat: [] };
}

/* ---------- copy ---------- */
const HIGHLIGHTS: Record<string, string[]> = {
  speaker: ['Voiced for a wide, natural soundstage', 'Low-resonance frame for clean midrange', 'Runs well from modest amplifier power', 'Tested for long-term vibration and heat'],
  subwoofer: ['Controlled excursion for tight, fast bass', 'Heavy-duty motor with generous thermal headroom', 'Reinforced cone resists flexing at high levels', 'Voiced to blend with Sonvera speakers'],
  box: ['Acoustically braced for low panel noise', 'Compact enclosure with generous output', 'Quick install with clear wiring labels'],
  amp: ['Efficient design runs cool under load', 'Quiet noise floor for detailed playback', 'Full protection circuitry', 'Compact footprint for tight installs'],
  dsp: ['Integrated digital processing core', 'Guided setup with auto-calibration', 'Per-channel time alignment and equalisation'],
  processor: ['High-resolution conversion end to end', 'Guided tuning in the Sonvera app', 'Preset memories for quick switching'],
  source: ['Marine-sealed front panel', 'Simple zone control', 'Bluetooth and USB audio'],
  access: ['Designed to keep installs reversible', 'Tested for fit on the listed models', 'Clear fitting notes included'],
  merch: ['Original Sonvera design', 'Quality construction', 'Available in several colours'],
};
const pitchOf = (name: string | null) => (name ? SERIES_BY_NAME[name]?.pitch : undefined) ?? 'built for demanding listeners';
function summary(g: Gen, tax: Tax, ser: string | null) {
  const where = tax.division === 'marine' ? 'on the water' : 'on the road';
  if (tax.cat === 'merchandising') return `A Sonvera ${g.name.replace('Sonvera ', '').toLowerCase()} for fans, installers and showrooms.`;
  if (tax.cat === 'accessories') return `${g.tagline.split(' | ')[0]} from the Sonvera installation range, made for a clean, reversible fit.`;
  return `${g.name} is part of the ${ser} line, ${pitchOf(ser)}. Designed for convincing sound ${where}.`;
}
function descriptions(g: Gen, tax: Tax, ser: string | null, r: R): string[] {
  if (tax.cat === 'merchandising') return [`${g.name} carries the Sonvera mark in a clean, understated design. It suits everyday wear, the workshop or the showroom.`, 'Sonvera Audio is a demonstration brand; this item is part of the demonstration catalogue and is not for sale.'];
  if (tax.cat === 'accessories') return [`${g.name} helps you get a tidy, professional result. It was developed to fit the models listed and to keep the original wiring intact where possible.`, pick(r, ['Fitting takes minutes with common tools, and every connection is labelled.', 'No cutting or splicing is needed, so the installation can be reversed at any time.', 'It ships with a printed fitting note and the hardware needed for a standard installation.'])];
  return [`${g.name} belongs to the ${ser} line, ${pitchOf(ser)}. The goal is simple: clear detail, a stable image and the headroom to stay composed when the music gets loud.`, pick(r, ['It pairs naturally with other Sonvera components, so a system can grow step by step without losing balance.', 'Careful tuning of the materials and the mechanical design keeps colouration low, which is what makes long listening sessions comfortable.', 'Every unit is checked against its published specification before it leaves the factory.'])];
}

/* ---------- build products ---------- */
const codeOf: Record<CatKey, string> = { speakers: 'SP', subwoofers: 'SB', 'subwoofer-boxes': 'BX', amplifiers: 'AM', 'dsp-amplifiers': 'DA', processors: 'PR', accessories: 'AC', merchandising: 'ME', 'source-units': 'SU' };
const products: Product[] = [];
const research = rProducts.map((p) => ({ p, slug: p.url.split('/product/')[1].replace(/\/$/, ''), tax: taxonomy(p) })).sort((a, b) => a.slug.localeCompare(b.slug));
let counter = 100;
for (const { p, slug, tax } of research) {
  const r = rng(hash(slug));
  const hasSpecs = Object.keys(p.specs).length > 0;
  const eng = hasSpecs || CORE.has(tax.cat);
  const ser = tax.series ? SERIES[tax.series].name : null; const marine = tax.division === 'marine';
  let g: Gen;
  switch (tax.cat) {
    case 'speakers': g = genSpeaker(r, p, ser ?? 'Lumen', marine, eng); break;
    case 'subwoofers': g = genSub(r, ser ?? 'Lumen', marine, eng); break;
    case 'subwoofer-boxes': g = genBox(r, ser ?? 'Lumen', eng); break;
    case 'amplifiers': g = genAmp(r, ser ?? 'Strata', marine, false, eng); break;
    case 'dsp-amplifiers': g = genAmp(r, ser ?? 'Vector', false, true, eng); break;
    case 'processors': g = genProcessor(r, ser ?? 'Pulse', eng); break;
    case 'source-units': g = genSource(r, ser ?? 'Cadenza', eng); break;
    case 'merchandising': g = genMerch(r, p); break;
    default: g = genAccessory(r, p, tax.sub ?? 'others', marine, hasSpecs);
  }
  const hl = tax.cat === 'accessories' ? 'access' : tax.cat === 'merchandising' ? 'merch' : g.art === 'tweeter' || g.art === 'coaxial' ? 'speaker' : g.art;
  const pool = HIGHLIGHTS[hl] ?? HIGHLIGHTS.speaker;
  const highlights = [...pool].sort(() => r() - 0.5).slice(0, between(r, 3, Math.min(4, pool.length))).concat(marine && tax.cat !== 'accessories' && tax.cat !== 'merchandising' ? ['Salt-fog validated, marine-grade construction'] : []);
  const techs = tax.cat === 'accessories' || tax.cat === 'merchandising' ? [] : [...(TECHS[ser ?? ''] ?? [])].slice(0, 2).concat(marine ? [MARINE_TECH] : []);
  const catId = `${marine ? 'marine' : 'auto'}-${tax.cat}`;
  const collectionIds: string[] = [];
  if (collIds.has(catId)) collectionIds.push(catId);
  if (tax.series) { const sid = `${catId}-${SERIES[tax.series].slug}`; if (collIds.has(sid) && !EMPTY_IDS.has(sid)) collectionIds.push(sid); }
  if (tax.sub) { const sid = `${catId}-${tax.sub}`; if (collIds.has(sid) && !EMPTY_IDS.has(sid)) collectionIds.push(sid); }
  if (!collectionIds.length) throw new Error('product has no collection: ' + slug);
  products.push({
    id: `p${String(products.length + 1).padStart(3, '0')}`, slug: g.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), sku: `SV-${codeOf[tax.cat]}-${counter++}`,
    name: g.name, series: ser, division: tax.division, categoryId: catId, categoryTitle: CAT_TITLES[tax.cat], subcategory: tax.sub ? SUB_TITLES[tax.sub] : null, collectionIds,
    layout: g.groups.length ? 'engineered' : 'accessory', tagline: g.tagline, summary: summary(g, tax, ser), description: descriptions(g, tax, ser, r), specGroups: g.groups, highlights, technologies: techs,
    facets: g.facets, compat: g.compat, relatedIds: [], art: { kind: g.art, palette: tax.series ? SERIES[tax.series].palette : 6, seed: hash(slug) % 10000 },
    releasedAt: `20${between(r, 21, 26)}-${String(between(r, 1, 12)).padStart(2, '0')}-${String(between(r, 1, 28)).padStart(2, '0')}`, featured: false,
  });
}
const slugSeen = new Set<string>();
for (const p of products) { let s = p.slug, i = 2; while (slugSeen.has(s)) s = `${p.slug}-${i++}`; p.slug = s; slugSeen.add(s); }
const byColl = new Map<string, Product[]>();
for (const p of products) for (const c of p.collectionIds) { if (!byColl.has(c)) byColl.set(c, []); byColl.get(c)!.push(p); }
for (const p of products) {
  const r = rng(hash(p.slug + 'rel'));
  const pool = [...new Set([...(byColl.get(p.collectionIds[p.collectionIds.length - 1]) ?? []), ...(byColl.get(p.collectionIds[0]) ?? [])])].filter((x) => x.id !== p.id);
  const fallback = products.filter((x) => x.division === p.division && x.id !== p.id && x.layout === 'engineered');
  p.relatedIds = (pool.length ? pool : fallback).sort(() => r() - 0.5).slice(0, 4).map((x) => x.id);
}
for (const p of products) p.featured = p.layout === 'engineered' && ['Zenith', 'Aria II', 'Vector', 'Pulse'].includes(p.series ?? '') && hash(p.slug) % 3 === 0;
for (const p of products) if (p.layout === 'engineered' && p.series && !p.featured && products.filter((x) => x.featured).length < 12) p.featured = true;

/* ---------- collections ---------- */
const collections: Collection[] = collDefs.map((d) => {
  const marine = d.division === 'marine'; const prefix = marine ? 'marine' : 'auto';
  let kind: Collection['kind'] = 'category'; let parentId: string | null = null; let title = ''; let blurb = ''; let art: ArtKind = 'kit'; let palette = marine ? 5 : 6;
  if (d.special === 'marine-range') { title = 'Marine Range'; blurb = 'The complete Sonvera marine range. Browse by product type from the Marine menu.'; art = 'speaker'; }
  else if (d.special === 'miscellaneous') { title = 'Miscellaneous'; blurb = 'Items that do not fit another collection.'; }
  else if (d.cat && !d.rest) { title = `${marine ? 'Marine ' : ''}${CAT_TITLES[d.cat]}`; blurb = CAT_BLURB[d.cat]; art = CAT_ART[d.cat]; }
  else if (d.cat && d.rest) {
    parentId = `${prefix}-${d.cat}`;
    const ser = Object.values(SERIES).find((s) => s.slug === d.rest);
    if (ser) { kind = 'series'; title = `${ser.name} ${CAT_TITLES[d.cat]}`; blurb = `${CAT_TITLES[d.cat]} from the ${ser.name} line, ${ser.pitch}.`; palette = ser.palette; art = CAT_ART[d.cat]; }
    else { kind = 'subcategory'; title = d.rest === 'accessories' ? 'Accessories' : SUB_TITLES[d.rest] ?? d.rest.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase()); blurb = SUB_BLURB[d.rest] ?? 'Installation parts and extras for this range.'; art = SUB_ART[d.rest] ?? 'kit'; }
  }
  return { id: d.id, slug: d.id, division: d.division, parentId, kind, title, blurb, facets: d.facets, productCount: products.filter((p) => p.collectionIds.includes(d.id)).length, palette, art };
});
for (const c of collections) {
  const isEmpty = EMPTY_IDS.has(c.id);
  if (isEmpty && c.productCount !== 0) throw new Error('empty collection has products: ' + c.id);
  if (!isEmpty && c.productCount === 0) throw new Error('unexpected empty collection: ' + c.id);
}
if (products.length !== 282) throw new Error('expected 282 products, got ' + products.length);
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'products.json'), JSON.stringify(products));
fs.writeFileSync(path.join(OUT, 'collections.json'), JSON.stringify(collections, null, 1));
const eng = products.filter((p) => p.layout === 'engineered').length;
console.log(`products ${products.length} (engineered ${eng}, accessory-layout ${products.length - eng}); collections ${collections.length}; empty ${collections.filter((c) => !c.productCount).length}; featured ${products.filter((p) => p.featured).length}`);
