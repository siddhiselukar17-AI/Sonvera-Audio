import type { BlogPost } from '../../types';

/** Original, fictional blog posts for the Sonvera Audio demonstration site. */
export const BLOG: BlogPost[] = [
  {
    slug: 'planning-a-system-from-the-doors-out', title: 'Planning a system from the doors out', date: '2026-11-18', author: 'Marta Ellison', readMinutes: 6, tag: 'Guides', palette: 1,
    excerpt: 'Why the speakers in your doors are the best place to begin, and what to add next.',
    body: [
      { heading: 'Start with what you hear most', text: 'In most cars the front doors carry the vocals and the detail. A good pair of component speakers, fitted properly, changes a system more than any other single upgrade.' },
      { heading: 'Add power with a purpose', text: 'Once the speakers are in, an amplifier lets them reach their potential. Match the amplifier to the speakers’ RMS rating rather than the peak figure, and leave a little headroom.' },
      { heading: 'Finish with bass and tuning', text: 'A compact subwoofer fills the bottom octave, and a processor ties the whole system together. Tuning by ear and by measurement is where a good system becomes a great one.' },
    ],
  },
  {
    slug: 'what-rms-power-really-means', title: 'What RMS power really means', date: '2026-10-22', author: 'Tomas Reyes', readMinutes: 5, tag: 'Technology', palette: 3,
    excerpt: 'A plain-language guide to power ratings, and why bigger is not always better.',
    body: [
      { heading: 'RMS and peak', text: 'RMS describes the power a component can handle continuously. Peak describes a short burst. For choosing amplifiers and speakers, RMS is the number to compare.' },
      { heading: 'Matching components', text: 'An amplifier that delivers a little more than the speaker’s RMS rating gives clean headroom without risking damage, as long as the gain is set properly.' },
    ],
  },
  {
    slug: 'sound-on-the-water', title: 'Sound on the water: what changes at sea', date: '2026-09-30', author: 'Ines Almeida', readMinutes: 7, tag: 'Marine', palette: 5,
    excerpt: 'No walls, no ceiling and plenty of wind. How marine audio is designed differently.',
    body: [
      { heading: 'An open acoustic space', text: 'Outdoors there are no reflecting surfaces to reinforce bass. A marine subwoofer needs more excursion and efficient cooling to produce satisfying low frequencies.' },
      { heading: 'Built for the environment', text: 'Salt, sun and constant motion are hard on materials. Marine components use sealed housings, stainless fixings and UV-stable cones.' },
      { heading: 'Placement matters', text: 'Because sound disperses quickly, speaker placement and the number of zones matter more than raw power. Plan the layout before choosing the hardware.' },
    ],
  },
  {
    slug: 'a-clean-harness-install', title: 'A clean harness install, step by step', date: '2026-09-09', author: 'Marta Ellison', readMinutes: 4, tag: 'Installation', palette: 0,
    excerpt: 'How plug-and-play harnesses keep an installation tidy and reversible.',
    body: [
      { heading: 'Why harnesses help', text: 'A vehicle-specific harness plugs into the factory connector, so there is no cutting or splicing. The installation can be removed at any time without trace.' },
      { heading: 'The process', text: 'Disconnect the battery, remove the trim, unplug the factory connector, plug in the harness and route the cables along existing looms. Test before refitting the trim.' },
    ],
  },
  {
    slug: 'tuning-with-your-ears-and-a-microphone', title: 'Tuning with your ears and a microphone', date: '2026-08-12', author: 'Tomas Reyes', readMinutes: 8, tag: 'Technology', palette: 3,
    excerpt: 'Measurements show where the problems are. Your ears decide what to do about them.',
    body: [
      { heading: 'Measure first', text: 'A measurement microphone reveals peaks and dips caused by the cabin. Start by correcting the obvious ones and leave subtle adjustments for listening.' },
      { heading: 'Then listen', text: 'Play familiar music at moderate volume and adjust time alignment until the stage centres on the dashboard. Small changes often make the biggest difference.' },
      { heading: 'Save your presets', text: 'Store a measured preset and a listening preset. Switching between them is the fastest way to hear what each change does.' },
    ],
  },
  {
    slug: 'choosing-speakers-for-a-boat', title: 'Choosing speakers for a boat', date: '2026-07-15', author: 'Ines Almeida', readMinutes: 5, tag: 'Marine', palette: 5,
    excerpt: 'Size, sensitivity and placement: a short checklist before you buy.',
    body: [
      { heading: 'Think in zones', text: 'Cockpit, cabin and foredeck are separate listening areas. Plan each one, then choose speakers that suit the space.' },
      { heading: 'Check the build', text: 'Look for sealed construction, UV-stable cones and corrosion-resistant fixings. A salt-fog validated mark is a useful sign.' },
    ],
  },
  {
    slug: 'the-story-of-the-sonvera-name', title: 'The story of the Sonvera name', date: '2026-06-03', author: 'Editorial team', readMinutes: 3, tag: 'Company', palette: 6,
    excerpt: 'Where the name came from and what it stands for.',
    body: [
      { heading: 'A name from two words', text: 'Sonvera joins the idea of sound with the idea of truth. We want every product to sound honest and detailed.' },
      { heading: 'A demonstration brand', text: 'Sonvera Audio is a fictional brand created for a demonstration website. Its products, people and stories are invented.' },
    ],
  },
  {
    slug: 'caring-for-your-system-in-winter', title: 'Caring for your system in winter', date: '2026-01-14', author: 'Marta Ellison', readMinutes: 4, tag: 'Guides', palette: 2,
    excerpt: 'Simple habits that protect your amplifiers, speakers and wiring in cold weather.',
    body: [
      { heading: 'Let the cabin warm up', text: 'Cold speaker surrounds are stiffer. Let the cabin warm up before playing at high volume to protect them.' },
      { heading: 'Check connections', text: 'Temperature swings can loosen terminals. Once a season, check that power and speaker connections are tight and corrosion-free.' },
    ],
  },
];
