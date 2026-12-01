// The three founders: contact cards, author boxes, the team page and Person schema. Bios are written
// by Claude and approved once by each founder (docs/relaunch/01-besluiten.md §5). Other team members
// (TEAM_MEMBERS, below) only appear on the team page.

export type FounderId = 'frans-hoorn' | 'david-homan' | 'jan-brusse';

export interface Founder {
  id: FounderId;
  name: string;
  first: string;
  role: string;
  /** One line under the photo on the contact block: what you talk to this founder about. */
  hint: string;
  bio: string;
  photo: string;
  calendar: string;
  /** Profile URL; rendered and used as sameAs only once it is filled in. */
  linkedin?: string;
  en: { role: string; hint: string; bio: string };
}

export const FOUNDERS: Record<FounderId, Founder> = {
  'frans-hoorn': {
    id: 'frans-hoorn',
    name: 'Frans Hoorn',
    first: 'Frans',
    role: 'Co-Founder, business case en strategie',
    hint: 'Business case en scoping',
    bio: 'Frans leidt de startsprint en de business case: wat kost het, wat levert het op en wanneer verdient het zich terug. Hij combineert strategisch denken met een scherp oog voor hoe mensen software echt gebruiken.',
    photo: '/team/frans.webp',
    calendar: 'https://calendar.app.google/juFpF3MDmikH4BVS8',
    linkedin: 'https://www.linkedin.com/in/frans-hoorn-057b082a/',
    en: {
      role: 'Co-Founder, business case and strategy',
      hint: 'Business case and scoping',
      bio: 'Frans leads the start sprint and the business case: what it costs, what it returns and when it pays for itself. He combines strategic thinking with a sharp eye for how people actually use software.',
    },
  },
  'david-homan': {
    id: 'david-homan',
    name: 'David Homan',
    first: 'David',
    role: 'Co-Founder, software en compliance',
    hint: 'Bouw, hosting en compliance',
    bio: 'David leidt de bouw, van prototype tot een systeem dat in je eigen landschap draait. AI Act-classificatie, logging, security en hosting zitten bij hem vanaf de tekentafel in het ontwerp.',
    photo: '/team/david.webp',
    calendar: 'https://calendar.app.google/GcA1oBNwzyFZtW5W6',
    linkedin: 'https://www.linkedin.com/in/davidnhoman/',
    en: {
      role: 'Co-Founder, software and compliance',
      hint: 'Build, hosting and compliance',
      bio: 'David leads the build, from prototype to a system that runs in your own landscape. AI Act classification, logging, security and hosting are built into the design from the start.',
    },
  },
  'jan-brusse': {
    id: 'jan-brusse',
    name: 'Jan Brusse',
    first: 'Jan',
    role: 'Co-Founder, training en adoptie',
    hint: 'Adoptie en training bij je team',
    bio: 'Jan zorgt dat het team dat met een systeem gaat werken er ook mee kan werken, met training op het systeem zelf en op de werkvloer. Hij maakt technologie toegankelijk, van AI-geletterdheid tot de directiesessie over digitale soevereiniteit.',
    photo: '/team/jan.webp',
    calendar: 'https://calendar.app.google/un3fLvb7ht4f7PBWA',
    linkedin: 'https://www.linkedin.com/in/jan-brusse-42a5a3139/',
    en: {
      role: 'Co-Founder, training and adoption',
      hint: 'Adoption and training for your team',
      bio: 'Jan makes sure the team that will use a system can actually work with it, with training on the system itself, on the work floor. He makes technology accessible, from AI literacy to the board session on digital sovereignty.',
    },
  },
};

export const FOUNDER_ORDER: FounderId[] = ['frans-hoorn', 'david-homan', 'jan-brusse'];

/**
 * The rest of the team. On the team page each gets a block as large as a founder's, after the
 * founders (who come first, in a random order), without a calendar button or Person schema.
 * Contact cards, author boxes and job contacts stay with FOUNDERS. No end dates or "intern"
 * on the site: people look her up when she calls (Frans, 2026-12-01).
 */
export interface TeamMember {
  id: string;
  name: string;
  /** The tag above the name: the member's discipline. */
  role: string;
  /** Tag colour: sales sits with business case and strategy, so red. */
  accent: 'red' | 'blue' | 'dark';
  bio: string;
  /** One line of background (study, earlier work). */
  background: string;
  photo: string;
  /** Profile URL; rendered only once it is filled in. */
  linkedin?: string;
  en: { role: string; bio: string; background: string };
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    // Since 1 December 2026; hired by Jan, works with all three founders.
    id: 'monica-roibu',
    name: 'Monica-Maria Roibu',
    role: 'Sales en business development',
    accent: 'red',
    bio: 'Monica werkt in sales en business development, met kennis van hoe bedrijven AI-tools veilig en volgens de regels invoeren.',
    background: 'Studeerde af in Technology Law and Innovation aan de Rijksuniversiteit Groningen, met de focus op gegevensbescherming en AI, en volgt in deeltijd de master International Business Law aan Tilburg University.',
    photo: '/team/monica.webp',
    en: {
      role: 'Sales and business development',
      bio: 'Monica works in sales and business development, and knows how companies can bring in AI tools safely and within the rules.',
      background: 'Graduated in Technology Law and Innovation from the University of Groningen, focusing on data protection and AI, and is doing a part-time master’s in International Business Law at Tilburg University.',
    },
  },
];

/** A team member's role, bio and background in the page's language. */
export function memberText(m: TeamMember, lang: 'nl' | 'en') {
  return lang === 'en' ? m.en : { role: m.role, bio: m.bio, background: m.background };
}

/** The AI agents that work with the team (Frans, 2026-12-01: "+30"). */
export const AGENT_COUNT = 30;

/** A founder's role, hint and bio in the page's language. */
export function founderText(id: FounderId, lang: 'nl' | 'en') {
  const f = FOUNDERS[id];
  return lang === 'en' ? f.en : { role: f.role, hint: f.hint, bio: f.bio };
}

export function personSchema(id: FounderId) {
  const f = FOUNDERS[id];
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `https://aiheroes.io/#${f.id}`,
    name: f.name,
    jobTitle: f.role,
    image: `https://aiheroes.io${f.photo}`,
    worksFor: { '@id': 'https://aiheroes.io/#organization' },
    ...(f.linkedin ? { sameAs: [f.linkedin] } : {}),
  };
}
