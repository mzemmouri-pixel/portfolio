/**
 * Portfolio Data — Meryem Zemmouri
 * ================================
 * Single source of truth for all portfolio content.
 * Edit this file to update the portfolio — no other file needs to change.
 * Sections with empty arrays or undefined values are automatically hidden.
 */

/* ──────────────────────────── Types ──────────────────────────── */

export interface PersonalInfo {
  firstName: string;
  lastName: string;
  title: string;
  subtitle: string;
  emails: string[];
  phone?: string;
  location: string;
  avatar: string;
  availabilityBadge: string;
  aboutParagraphs: string[];
  cvUrl?: string;
}

export interface Stat {
  label: string;
  value: string;
}

export interface SkillCategory {
  icon: string;
  title: string;
  skills: string[];
}

export interface SoftSkill {
  icon: string;
  name: string;
  description: string;
}

export interface Education {
  period: string;
  degree: string;
  field: string;
  institution: string;
  institutionUrl?: string;
  description: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  description: string;
  current?: boolean;
}

export interface Publication {
  year: string;
  title: string;
  journal: string;
  authors: string;
  doi?: string;
  url?: string;
  role: 'first' | 'co';
}

export interface Certification {
  name: string;
  issuer: string;
  issuerUrl?: string;
  date: string;
  skills: string[];
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  url?: string;
  github?: string;
}

export interface SocialLink {
  name: string;
  icon: string;
  url: string;
  label: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: string;
}

/* ──────────────────────────── Data ──────────────────────────── */

export const personalInfo: PersonalInfo = {
  firstName: 'Meryem',
  lastName: 'Zemmouri',
  title: 'Étudiante en Ingénierie Informatique',
  subtitle:
    "Première année à l'ESISA — Passionnée par les nouvelles technologies, la programmation et l'innovation.",
  emails: ['m.zemmouri@esisa.ac.ma'],
  location: 'Fès, Maroc',
  avatar: 'https://avatars.githubusercontent.com/u/235661914?v=4',
  availabilityBadge: 'Disponible pour un stage',
  aboutParagraphs: [
    "Actuellement en première année d'ingénierie informatique à l'ESISA (École Supérieure d'Ingénierie en Sciences Appliquées) à Fès, je construis des bases solides en programmation, algorithmique et développement web.",
    "Titulaire d'un Baccalauréat en Sciences Physiques, j'ai développé un esprit analytique et une rigueur qui me servent au quotidien dans mes études en informatique.",
    "Trilingue (Arabe, Français, Anglais), je suis à l'aise dans des environnements multiculturels et capable de communiquer efficacement dans différents contextes académiques et professionnels.",
    "Curieuse et motivée, je m'intéresse aux nouvelles technologies, à la lecture scientifique et au travail collaboratif. Je cherche constamment à élargir mes compétences et à contribuer à des projets innovants.",
  ],
  cvUrl: undefined,
};

export const stats: Stat[] = [
  { label: 'Projets', value: '2+' },
  { label: 'Technologies', value: '6+' },
  { label: 'Langues', value: '3' },
  { label: "Année d'études", value: '1ère' },
];

export const technicalSkills: SkillCategory[] = [
  {
    icon: 'code',
    title: 'Langages de programmation',
    skills: ['HTML', 'CSS', 'JavaScript', 'C', 'SQL'],
  },
  {
    icon: 'layout',
    title: 'Développement Web',
    skills: ['HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    icon: 'database',
    title: 'Bases de données',
    skills: ['MySQL', 'SQL'],
  },
  {
    icon: 'monitor',
    title: 'Outils & Environnements',
    skills: ['VS Code', 'Git', 'GitHub', 'Windows', 'Linux'],
  },
  {
    icon: 'brain',
    title: 'Fondamentaux',
    skills: ['Algorithmique', 'Logique de programmation', 'Structures de données'],
  },
];

export const softSkills: SoftSkill[] = [
  {
    icon: 'users',
    name: 'Travail en équipe',
    description:
      "J'apprécie la collaboration et la synergie de groupe pour atteindre des objectifs communs.",
  },
  {
    icon: 'lightbulb',
    name: 'Résolution de problèmes',
    description:
      'Capacité à analyser des situations complexes et trouver des solutions créatives.',
  },
  {
    icon: 'target',
    name: 'Organisation & Rigueur',
    description:
      'Méthodique et organisée dans la gestion des projets et du temps.',
  },
  {
    icon: 'refresh',
    name: 'Adaptabilité',
    description:
      "Capacité à m'adapter rapidement à de nouveaux environnements et technologies.",
  },
  {
    icon: 'globe',
    name: 'Communication multilingue',
    description:
      'Arabe, Français et Anglais — communication fluide dans divers contextes.',
  },
];

export const education: Education[] = [
  {
    period: '2024 – Présent',
    degree: "Cycle d'ingénierie",
    field: 'Ingénierie Informatique',
    institution: 'ESISA – École Supérieure d\'Ingénierie en Sciences Appliquées',
    institutionUrl: 'https://www.esisa.ac.ma',
    description:
      'Formation en ingénierie informatique couvrant la programmation, les algorithmes, les bases de données, le développement web et les fondamentaux du génie logiciel.',
  },
  {
    period: '2024',
    degree: 'Baccalauréat',
    field: 'Sciences Physiques',
    institution: 'Lycée, Fès',
    description:
      "Baccalauréat en Sciences Physiques avec développement d'un esprit analytique et d'une rigueur scientifique.",
  },
];

/** Optional — leave empty array if no professional experience */
export const experiences: Experience[] = [];

/** Optional — leave empty array if no publications */
export const publications: Publication[] = [];

/** Optional — leave empty array if no certifications */
export const certifications: Certification[] = [];

export const projects: Project[] = [
  {
    title: 'Remise à Niveau Web',
    description:
      'Site web de remise à niveau réalisé en binôme, couvrant les fondamentaux du développement web avec HTML et CSS. Projet académique collaboratif démontrant les compétences en structuration de pages et en stylisation.',
    tags: ['HTML', 'CSS', 'Projet académique'],
    github: 'https://github.com/mzemmouri-pixel/remiseniveauweb',
  },
  {
    title: 'Student Management',
    description:
      "Application de gestion d'étudiants — projet académique en cours de développement pour s'exercer à la logique de programmation et à la gestion de données.",
    tags: ['Gestion', 'Projet académique'],
    github: 'https://github.com/mzemmouri-pixel/student-management',
  },
];

export const socialLinks: SocialLink[] = [
  {
    name: 'GitHub',
    icon: 'github',
    url: 'https://github.com/mzemmouri-pixel',
    label: 'GitHub',
  },
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    url: 'https://www.linkedin.com/in/meryem-zemmouri-4491b63b6/',
    label: 'LinkedIn',
  },
  {
    name: 'Email',
    icon: 'mail',
    url: 'mailto:m.zemmouri@esisa.ac.ma',
    label: 'Email',
  },
];

/* ──────────────── Dynamic Navigation ──────────────── */

function buildNavItems(): NavItem[] {
  const items: NavItem[] = [
    { label: 'Accueil', href: '#hero', icon: 'home' },
    { label: 'À propos', href: '#about', icon: 'user' },
    { label: 'Compétences', href: '#skills', icon: 'sparkles' },
    { label: 'Formation', href: '#education', icon: 'graduation' },
  ];

  if (experiences.length > 0) {
    items.push({ label: 'Expérience', href: '#experience', icon: 'briefcase' });
  }

  if (publications.length > 0) {
    items.push({ label: 'Publications', href: '#publications', icon: 'book' });
  }

  if (certifications.length > 0) {
    items.push({ label: 'Certifications', href: '#certifications', icon: 'award' });
  }

  items.push({ label: 'Projets', href: '#projects', icon: 'folder' });
  items.push({ label: 'Contact', href: '#contact', icon: 'send' });

  return items;
}

export const navItems: NavItem[] = buildNavItems();
