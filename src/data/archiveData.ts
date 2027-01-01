import type {
  CharacterItem,
  FactItem,
  IdentityCardItem,
  NavItem,
  ServiceItem,
  StatItem,
} from '../types/archive';

export const PROFILE_AVATAR_URL = 'https://imgh.in/host/bvtv92';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'dossier', label: 'Dossier' },
  { id: 'characters', label: 'Characters' },
  { id: 'services', label: 'Services' },
];

export const IDENTITY_CARDS: IdentityCardItem[] = [
  {
    id: 'web-architect',
    icon: '◈',
    title: 'Web Architect',
    description:
      'Modern interfaces, polished layouts and interactive experiences with a strong visual identity.',
    tag: 'front-end',
  },
  {
    id: 'cybersecurity',
    icon: '霊',
    title: 'Cybersecurity',
    description:
      'Coding and cybersecurity remain part of the original ZYREX identity, presented here as a personal technical interest.',
    tag: 'security',
  },
];

export const DOSSIER_STATS: StatItem[] = [
  { value: '16', label: 'Age' },
  { value: '01', label: 'Student · Bot Architect' },
  { value: '6+', label: 'Projects' },
  { value: '4.9/5', label: 'Original profile rating' },
];

export const PERSONAL_FACTS: FactItem[] = [
  { label: 'Name', value: 'ZYREX' },
  { label: 'Profession', value: 'Student · Bot Architect' },
  { label: 'Hobby', value: 'Coding & Cybersecurity' },
  { label: 'Languages', value: '3 languages' },
];

export const TECHNICAL_SKILLS: string[] = [
  'Python',
  'Node.js',
  'Redis',
  'AES-256',
  'Docker',
  'NLP',
  'Cybersecurity',
  'C++',
  'Network Pentesting',
];

export const CHARACTERS: CharacterItem[] = [
  {
    id: 'ichigo',
    name: 'Ichigo Kurosaki',
    subtitle: 'Substitute Soul Reaper',
    imageClass: "bg-[url('https://bleach-anime.com/assets/img/special/gallery/main_09.jpg')]",
    traitLabel: 'Trait · Relentless Protector',
    traitTitle: 'Ichigo Kurosaki × ZYREX',
    traitDescription:
      'Like Ichigo, ZYREX steps up when it matters. He builds and defends systems the way Ichigo defends his friends — never backing down, and getting stronger every time he is pushed past his limit.',
  },
  {
    id: 'byakuya',
    name: 'Byakuya',
    subtitle: 'Squad 6 captain',
    imageClass: "bg-[url('https://bleach-anime.com/assets/img/special/gallery/main_08.jpg')]",
    traitLabel: 'Trait · Discipline & Precision',
    traitTitle: 'Byakuya × ZYREX',
    traitDescription:
      "Byakuya's calm control mirrors ZYREX's clean, structured code. Every line is deliberate, every system hardened — security first, no wasted movement.",
  },
  {
    id: 'soul-society',
    name: 'Soul Society',
    subtitle: 'Seireitei atmosphere',
    imageClass: "bg-[url('https://bleach-anime.com/assets/img/special/gallery/main_07.jpg')]",
    traitLabel: 'Trait · The Architected World',
    traitTitle: 'Soul Society × ZYREX',
    traitDescription:
      'Seireitei is a vast, ordered world with layered defences. ZYREX designs the same way: well-organised bots and networks where every part has a role and every gate is guarded.',
  },
  {
    id: 'zangetsu',
    name: 'Zangetsu',
    subtitle: "Ichigo's Zanpakutō",
    imageClass: "bg-[url('https://bleach-anime.com/assets/img/special/gallery/main_01.jpg')]",
    traitLabel: 'Trait · Core Power Within',
    traitTitle: 'Zangetsu × ZYREX',
    traitDescription:
      'Zangetsu is the strength that was always inside Ichigo. For ZYREX that is his craft — Python, Node.js and cybersecurity skills sharpened into a weapon he carries everywhere.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-automation',
    icon: '◈',
    title: 'AI Automation',
    description: 'Machine learning models for threat detection, NLP, and process automation.',
    status: 'active',
    statusLabel: 'active',
  },
  {
    id: 'network-security',
    icon: '◇',
    title: 'Network Security',
    description: 'Firewall configuration, intrusion detection, and network hardening.',
    status: 'soon',
    statusLabel: 'coming soon',
  },
  {
    id: 'penetration-testing',
    icon: '△',
    title: 'Penetration Testing',
    description:
      'Ethical hacking and vulnerability assessment for web applications, networks, and APIs.',
    status: 'soon',
    statusLabel: 'coming soon',
  },
  {
    id: 'development',
    icon: '⌘',
    title: 'Development',
    description:
      'HTML, CSS, JavaScript and Python-focused projects with an emphasis on clean structure and reliable behavior.',
    status: 'active',
    statusLabel: 'active',
  },
];
