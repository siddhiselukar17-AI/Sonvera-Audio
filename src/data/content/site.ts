import type { Dealer, Distributor } from '../../types';

export const BRAND = { name: 'Sonvera Audio', short: 'Sonvera', email: 'hello@sonvera.example', phone: '+00 000 000 0000', address: '1 Demonstration Way, Example City' };

/* ---------------- Marine editorial pages ---------------- */
export interface MarineSection { slug: string; title: string; kicker: string; lead: string; blocks: { heading: string; text: string }[]; cta: { label: string; to: string } }
export const MARINE_SECTIONS: MarineSection[] = [
  { slug: 'reference-line', title: 'The Reference Line', kicker: 'Zenith Marine', lead: 'A complete marine system designed for open water, where there are no walls to help the bass.',
    blocks: [
      { heading: 'Designed for no reflections', text: 'Outdoors, bass has to be produced rather than reinforced. Zenith marine drivers use higher excursion and vented motors to deliver weight without distortion.' },
      { heading: 'A system, not a collection', text: 'Speakers, subwoofers and amplifiers are voiced together, so a boat can start with a pair of speakers and grow into a full multi-zone system.' },
      { heading: 'Proven against salt', text: 'Every component is validated in salt fog for an extended period before it joins the range.' },
    ], cta: { label: 'Browse marine speakers', to: '/collections/marine-speakers' } },
  { slug: 'on-board', title: 'On Board', kicker: 'Real boats, real listening', lead: 'Sound plans for centre consoles, cruisers and sailing yachts.',
    blocks: [
      { heading: 'Cockpit and helm', text: 'Place speakers to cover the seating area and keep the helm clear. Waterproof wiring and sealed connectors prevent corrosion.' },
      { heading: 'Cabin and foredeck', text: 'Separate zones let you play quietly below deck while the cockpit stays lively. A multi-zone source unit makes it simple.' },
      { heading: 'Ask an expert', text: 'Our marine specialists can plan a layout for your boat from a few measurements and photos.' },
    ], cta: { label: 'Contact a marine specialist', to: '/contact?subject=marine' } },
  { slug: 'the-range', title: 'The Range', kicker: 'Speakers, subwoofers, amplifiers, source units', lead: 'Everything a marine system needs, in white and black finishes.',
    blocks: [
      { heading: 'Speakers', text: 'Coaxials, woofers, tweeters and component kits in sizes from compact to large cockpit.' },
      { heading: 'Subwoofers and amplifiers', text: 'Drivers with room to move and efficient amplifiers that run cool in a sealed compartment.' },
      { heading: 'Source units and accessories', text: 'Sealed controls, Bluetooth streaming and the remotes and interfaces that complete an install.' },
    ], cta: { label: 'See the marine range', to: '/collections/marine-speakers' } },
  { slug: 'design-details', title: 'Design Details', kicker: 'Iconic marine design', lead: 'Eight details that make marine products different from their road cousins.',
    blocks: [
      { heading: 'Form follows the sea', text: 'Smooth surfaces shed water, and bold shapes stay legible in bright sun.' },
      { heading: 'Materials that last', text: 'UV-stable cones, stainless hardware and sealed motors resist the marine environment.' },
    ], cta: { label: 'Explore the marine collection', to: '/collections/marine-speakers' } },
  { slug: 'our-story', title: 'Our Marine Story', kicker: 'Heritage', lead: 'How a car audio brand learned to love the sea.',
    blocks: [
      { heading: 'From the road to the water', text: 'The first marine prototype was a pair of road speakers wrapped in sealant. It did not last a week, and it taught us what to build instead.' },
      { heading: 'Years of testing', text: 'Winter sea trials, summer heat and thousands of hours in salt fog shaped today’s range.' },
    ], cta: { label: 'Read about the company', to: '/about' } },
];
export const ICONIC_HOTSPOTS = [
  { n: 1, title: 'Sealed motor', text: 'A sealed magnet assembly keeps salt and moisture away from the voice coil.' },
  { n: 2, title: 'Vented pole', text: 'Airflow through the pole piece cools the voice coil under high excursion.' },
  { n: 3, title: 'UV-stable cone', text: 'A polypropylene cone with UV inhibitors keeps its stiffness in strong sun.' },
  { n: 4, title: 'Rubber surround', text: 'A flexible, weatherproof surround that resists cracking.' },
  { n: 5, title: 'Stainless fixings', text: 'Marine-grade stainless steel hardware resists corrosion.' },
  { n: 6, title: 'Grille design', text: 'A moulded grille protects the cone and sheds water quickly.' },
  { n: 7, title: 'Gasket seal', text: 'A continuous gasket seals the mounting surface.' },
  { n: 8, title: 'Finish options', text: 'White and black finishes to suit any deck and any helm.' },
];

/* ---------------- About ---------------- */
export const TIMELINE = [
  { year: '1998', title: 'The first workshop', text: 'A small team starts building speakers for friends’ cars in a rented garage.' },
  { year: '2004', title: 'The first amplifier', text: 'A compact class D amplifier proves that efficiency and detail can go together.' },
  { year: '2010', title: 'Digital processing', text: 'The first processor introduces time alignment to a wider audience.' },
  { year: '2015', title: 'Going to sea', text: 'The first marine prototypes are tested on a small boat in the harbour.' },
  { year: '2019', title: 'Zenith', text: 'A flagship reference line sets a new internal standard for sound quality.' },
  { year: '2023', title: 'Plug-and-play fitting', text: 'Vehicle-specific harnesses and rings make installation quicker and reversible.' },
  { year: '2026', title: 'Today', text: 'A complete range for the road and the water, sold through a network of trained dealers.' },
];
export const PILLARS = [
  { title: 'Design', text: 'Shapes that are clear, restrained and easy to install. Every detail has a purpose.' },
  { title: 'Technology', text: 'Materials, motors and processing developed together so each product makes the others better.' },
  { title: 'Quality', text: 'Every unit is measured against its published specification before it leaves the factory.' },
];

/* ---------------- Support ---------------- */
export const FAQ = [
  { q: 'How do I choose the right amplifier?', a: 'Match the amplifier’s RMS power to your speakers’ RMS rating and leave a little headroom. A dealer or the configurator can recommend a balanced pack.' },
  { q: 'Do I need a processor?', a: 'A processor is optional but recommended. It lets you align the speakers to the listening position and correct the cabin’s acoustics.' },
  { q: 'Can I install a system myself?', a: 'Plug-and-play harnesses and speaker rings make fitting straightforward, but we recommend a trained dealer for tuning and for complex vehicles.' },
  { q: 'Are marine products different?', a: 'Yes. Marine components use sealed motors, UV-stable cones and corrosion-resistant hardware, and are validated in salt fog.' },
  { q: 'How do I update the firmware?', a: 'Connect a computer or phone with the companion app, choose your product and follow the guided update. It takes about five minutes.' },
  { q: 'Where can I find a manual?', a: 'Every engineered product page offers a printable specification sheet. Installation notes are included in the box.' },
  { q: 'How do I register my product?', a: 'Use the warranty page within 60 days of purchase. You will need the SKU and the serial number printed on the product.' },
  { q: 'What if something is faulty?', a: 'Contact your dealer, or use the contact form with your SKU and a description. We will arrange a repair or replacement under warranty.' },
];
export const WARRANTY = [
  { title: 'Coverage', text: 'All Sonvera amplifiers and processors carry a five-year warranty. Speakers and subwoofers carry two years. Accessories carry one year.' },
  { title: 'Registration', text: 'Register within 60 days of purchase from an authorised dealer to qualify for the extended period.' },
  { title: 'What is covered', text: 'Defects in materials and workmanship under normal use. Damage caused by misuse, flooding or unauthorised repair is not covered.' },
  { title: 'How to claim', text: 'Contact your dealer or our support team with the SKU, the serial number and proof of purchase.' },
];

/* ---------------- Dealers and distributors (fictional) ---------------- */
export const DEALERS: Dealer[] = [
  { id: 'd1', name: 'Northlight Car Audio', city: 'Manchester', country: 'United Kingdom', region: 'Europe', address: '12 Mill Lane', phone: '+00 000 000 0101', division: 'automotive' },
  { id: 'd2', name: 'Blue Hull Marine Electronics', city: 'Southampton', country: 'United Kingdom', region: 'Europe', address: 'Quay 4, Harbour Road', phone: '+00 000 000 0102', division: 'marine' },
  { id: 'd3', name: 'Klangwerk', city: 'Hamburg', country: 'Germany', region: 'Europe', address: 'Elbstrasse 18', phone: '+00 000 000 0103', division: 'both' },
  { id: 'd4', name: 'Atelier Son', city: 'Lyon', country: 'France', region: 'Europe', address: '5 rue du Port', phone: '+00 000 000 0104', division: 'automotive' },
  { id: 'd5', name: 'Costa Nautica Audio', city: 'Valencia', country: 'Spain', region: 'Europe', address: 'Muelle 9', phone: '+00 000 000 0105', division: 'marine' },
  { id: 'd6', name: 'Suono Pieno', city: 'Milan', country: 'Italy', region: 'Europe', address: 'Via dei Mille 22', phone: '+00 000 000 0106', division: 'both' },
  { id: 'd7', name: 'Harbourline Sound', city: 'Sydney', country: 'Australia', region: 'Asia-Pacific', address: '88 Pier Street', phone: '+00 000 000 0107', division: 'marine' },
  { id: 'd8', name: 'Torque & Tone', city: 'Melbourne', country: 'Australia', region: 'Asia-Pacific', address: '14 Foundry Road', phone: '+00 000 000 0108', division: 'automotive' },
  { id: 'd9', name: 'Meridian Sound Garage', city: 'Austin', country: 'United States', region: 'North America', address: '700 Congress Court', phone: '+00 000 000 0109', division: 'both' },
  { id: 'd10', name: 'Gulf Coast Marine Audio', city: 'Tampa', country: 'United States', region: 'North America', address: '31 Bayshore Drive', phone: '+00 000 000 0110', division: 'marine' },
  { id: 'd11', name: 'Maple Leaf Mobile Audio', city: 'Toronto', country: 'Canada', region: 'North America', address: '55 Lakeshore Blvd', phone: '+00 000 000 0111', division: 'automotive' },
  { id: 'd12', name: 'Sakura Sound Works', city: 'Osaka', country: 'Japan', region: 'Asia-Pacific', address: '3-2 Minato-ku', phone: '+00 000 000 0112', division: 'both' },
  { id: 'd13', name: 'Cape Audio Lab', city: 'Cape Town', country: 'South Africa', region: 'Africa', address: '9 Waterfront Close', phone: '+00 000 000 0113', division: 'both' },
  { id: 'd14', name: 'Desert Dune Audio', city: 'Dubai', country: 'United Arab Emirates', region: 'Middle East', address: 'Unit 5, Al Quoz', phone: '+00 000 000 0114', division: 'automotive' },
];
export const DISTRIBUTORS: Distributor[] = [
  { region: 'Europe', country: 'Germany', company: 'Klang Vertrieb GmbH', city: 'Hamburg', coverage: 'Germany, Austria, Switzerland' },
  { region: 'Europe', country: 'France', company: 'Son Distribution SAS', city: 'Lyon', coverage: 'France, Belgium' },
  { region: 'Europe', country: 'Italy', company: 'Suono Distribuzione', city: 'Milan', coverage: 'Italy, Malta' },
  { region: 'Europe', country: 'Spain', company: 'Costa Audio Iberia', city: 'Valencia', coverage: 'Spain, Portugal' },
  { region: 'North America', country: 'United States', company: 'Meridian Audio Group', city: 'Austin', coverage: 'United States' },
  { region: 'North America', country: 'Canada', company: 'Maple Mobile Distribution', city: 'Toronto', coverage: 'Canada' },
  { region: 'Asia-Pacific', country: 'Australia', company: 'Pacific Sound Trading', city: 'Sydney', coverage: 'Australia, New Zealand' },
  { region: 'Asia-Pacific', country: 'Japan', company: 'Sakura Audio Co.', city: 'Osaka', coverage: 'Japan' },
  { region: 'Middle East', country: 'United Arab Emirates', company: 'Dune Trading', city: 'Dubai', coverage: 'Gulf region' },
  { region: 'Africa', country: 'South Africa', company: 'Cape Audio Distribution', city: 'Cape Town', coverage: 'Southern Africa' },
];

/* ---------------- Configurator ---------------- */
export interface VehicleModel { name: string; from: number; to: number; tier: 'essential' | 'reference' | 'signature' }
export const VEHICLES: Record<string, VehicleModel[]> = {
  'Aurelia Motors': [{ name: 'Corsa 3', from: 2012, to: 2024, tier: 'essential' }, { name: 'Vigo Estate', from: 2015, to: 2025, tier: 'reference' }, { name: 'Strada GT', from: 2018, to: 2026, tier: 'signature' }],
  'Brennan': [{ name: 'Hatch 200', from: 2010, to: 2022, tier: 'essential' }, { name: 'Tourer 500', from: 2014, to: 2025, tier: 'reference' }, { name: 'Executive S', from: 2019, to: 2026, tier: 'signature' }],
  'Calder & Rowe': [{ name: 'Fieldfare', from: 2011, to: 2023, tier: 'essential' }, { name: 'Ranger SE', from: 2016, to: 2026, tier: 'reference' }],
  'Delmar': [{ name: 'City One', from: 2013, to: 2024, tier: 'essential' }, { name: 'Coupe R', from: 2017, to: 2026, tier: 'signature' }, { name: 'Wagon 7', from: 2012, to: 2022, tier: 'reference' }],
  'Eskild': [{ name: 'Nordic 60', from: 2014, to: 2025, tier: 'reference' }, { name: 'Polar X', from: 2018, to: 2026, tier: 'signature' }],
  'Fiorenza': [{ name: 'Piccola', from: 2010, to: 2021, tier: 'essential' }, { name: 'Veloce', from: 2016, to: 2026, tier: 'signature' }],
};
export const PACKS = {
  essential: { name: 'Essential pack', series: 'Lumen', blurb: 'A clear upgrade over factory sound: component front speakers, a compact amplifier and a small subwoofer box.' },
  reference: { name: 'Reference pack', series: 'Aria II', blurb: 'Detailed, spacious sound: high-end front speakers, a DSP amplifier and a subwoofer driver.' },
  signature: { name: 'Signature pack', series: 'Zenith', blurb: 'Our no-compromise system: flagship speakers and amplification with full processing.' },
} as const;
