export type Lang = 'fr' | 'en';
export type Text = Record<Lang, string>;

export const EMAIL = 'salahzirari1@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/salaheddine-zirari';
export const SOURCE = 'https://github.com/SalahZirari1/salahzirari1.github.io';

const same = (s: string): Text => ({ fr: s, en: s });

export const nav = {
  expertise: same('Expertise'),
  work: { fr: 'Projets', en: 'Work' },
  path: { fr: 'Parcours', en: 'Experience' },
  skills: { fr: 'Compétences', en: 'Skills' },
  contact: same('Contact'),
} satisfies Record<string, Text>;

export const hero = {
  status: { fr: 'France · Ouvert aux opportunités', en: 'France · Open to opportunities' },
  role: { fr: 'Ingénieur Full Stack & DevOps', en: 'Full-Stack & DevOps Engineer' },
  pitch: {
    fr: 'Je construis des applications, je les mets en production et je les y maintiens.',
    en: 'I build applications, ship them to production and keep them running.',
  },
  contactCta: { fr: 'Me contacter', en: 'Get in touch' },
  workCta: { fr: 'Voir les projets', en: 'See my work' },
} satisfies Record<string, Text>;

export const pipeline = {
  title: { fr: 'Du commit à la prod', en: 'Commit to production' },
  live: { fr: 'En ligne', en: 'Live' },
  running: { fr: 'En cours', en: 'Running' },
  stages: [
    { fr: 'Code', en: 'Code' },
    { fr: 'Build', en: 'Build' },
    { fr: 'Tests', en: 'Tests' },
    { fr: 'Déploiement', en: 'Deploy' },
    { fr: 'Monitoring', en: 'Monitoring' },
  ] satisfies Text[],
};

export const figures: { value: string; label: Text }[] = [
  { value: '4+', label: { fr: "ans d'expérience", en: 'years of experience' } },
  { value: '2', label: { fr: 'ans comme tech lead', en: 'years as tech lead' } },
  { value: '18', label: { fr: 'pipelines CI/CD', en: 'CI/CD pipelines' } },
  { value: '1200+', label: { fr: 'commits sur XPower', en: 'commits on XPower' } },
];

export const expertise: { title: Text; body: Text }[] = [
  {
    title: same('Full stack'),
    body: { fr: 'De la base de données à l’interface.', en: 'From the database to the interface.' },
  },
  {
    title: same('DevOps'),
    body: { fr: 'Du commit à la production, sans étape manuelle.', en: 'From commit to production, no manual steps.' },
  },
  {
    title: same('Tech lead'),
    body: { fr: 'Architecture, revues de code, montée en compétence.', en: 'Architecture, code reviews, mentoring.' },
  },
];

export const featured = {
  meta: same('XPower · Illumi Markets, Paris · 2023\u00a0–\u2060\u00a02026'),
  title: { fr: "Les données de l'énergie européenne, en temps réel", en: 'European energy data, in real time' },
  lede: {
    fr: '20 opérateurs et bourses réunis sur une seule plateforme. J’en ai été le référent technique.',
    en: '20 operators and exchanges on a single platform. I was its technical lead.',
  },
  stats: [
    { value: '20', label: { fr: 'sources intégrées', en: 'sources integrated' } },
    { value: '190', label: { fr: 'projets .NET', en: '.NET projects' } },
    { value: '~200', label: { fr: 'tests automatisés', en: 'automated tests' } },
    { value: 'Millions', label: { fr: 'de données par jour', en: 'of data points a day' } },
  ],
  points: [
    {
      title: same('Architecture'),
      body: { fr: 'Un service par source, déployé indépendamment.', en: 'One service per source, deployed independently.' },
    },
    {
      title: { fr: 'Livraison', en: 'Delivery' },
      body: { fr: 'Chaque pull request compilée et testée.', en: 'Every pull request built and tested.' },
    },
    {
      title: { fr: 'Fiabilité', en: 'Reliability' },
      body: { fr: 'Données manquantes détectées et récupérées seules.', en: 'Missing data detected and recovered automatically.' },
    },
    {
      title: same('Performance'),
      body: { fr: 'Requêtes SQL et accès concurrents optimisés.', en: 'Tuned SQL queries and concurrent access.' },
    },
    {
      title: { fr: 'Sécurité', en: 'Security' },
      body: { fr: 'Double certificat, permissions auditées.', en: 'Dual certificates, audited permissions.' },
    },
    {
      title: { fr: 'Équipe', en: 'Team' },
      body: { fr: '4 développeurs encadrés.', en: 'Led 4 developers.' },
    },
  ],
  tags: ['.NET', 'Azure', 'SQL', 'RabbitMQ', 'Linux', 'ELK'],
};

export const market = {
  sources: ['RTE', 'ENTSO-E', 'EPEX', 'JAO', 'OTE', 'CEPS'],
  caption: { fr: 'Simulation · prix en €/MWh', en: 'Simulation · price in €/MWh' },
  label: {
    fr: 'Simulation : les données de six sources arrivent et font évoluer un cours de l’énergie en direct.',
    en: 'Simulation: data from six sources arrives and moves a live energy price.',
  },
};

export const otherWork: { meta: Text; title: Text; body: Text; tags: string[] }[] = [
  {
    meta: { fr: 'Reecho Consulting, Londres · 2022\u00a0–\u2060\u00a02023', en: 'Reecho Consulting, London · 2022\u00a0–\u2060\u00a02023' },
    title: { fr: 'Ingénierie logicielle', en: 'Software engineering' },
    body: {
      fr: 'Applications web livrées en production, de l’API à l’interface.',
      en: 'Web applications shipped to production, from API to interface.',
    },
    tags: ['React', 'ASP.NET Core', 'SQL Server'],
  },
  {
    meta: same('Freelance · 2023\u00a0–\u2060\u00a02025'),
    title: { fr: 'Applications de bout en bout', en: 'End-to-end applications' },
    body: { fr: 'Interface, API et données, du besoin à la livraison.', en: 'Interface, API and data, from brief to delivery.' },
    tags: ['React', '.NET', 'SQL'],
  },
];

const education: Text = { fr: 'Formation', en: 'Education' };
const job: Text = { fr: 'Expérience', en: 'Work' };

export const timeline: { years: string; kind: Text; title: Text; place: Text }[] = [
  {
    years: '2026 – 2028',
    kind: education,
    title: { fr: 'Mastère Expert en Informatique', en: "Master's in IT and Information Systems" },
    place: same('EPSI, Lyon'),
  },
  { years: '2023 – 2026', kind: job, title: same('Technical Lead'), place: same('Illumi Markets, Paris') },
  {
    years: '2023 – 2025',
    kind: job,
    title: { fr: 'Développeur freelance', en: 'Freelance Developer' },
    place: { fr: 'Clients externes', en: 'External clients' },
  },
  {
    years: '2022 – 2023',
    kind: job,
    title: { fr: 'Ingénieur logiciel', en: 'Software Engineer' },
    place: { fr: 'Reecho Consulting, Londres', en: 'Reecho Consulting, London' },
  },
  {
    years: '2022 – 2023',
    kind: education,
    title: { fr: 'Bachelor Génie Logiciel', en: "Bachelor's in Software Engineering" },
    place: same('ESRMI, Rabat'),
  },
];

export const skills: { title: Text; items: string[] }[] = [
  { title: same('Backend'), items: ['C#', '.NET', 'ASP.NET Core', 'EF Core', 'REST', 'RabbitMQ'] },
  { title: same('Frontend'), items: ['React', 'TypeScript', 'JavaScript'] },
  { title: { fr: 'Données', en: 'Data' }, items: ['SQL Server', 'Azure SQL'] },
  { title: same('DevOps'), items: ['Azure', 'Azure DevOps', 'GitHub Actions', 'Linux', 'ELK'] },
  { title: { fr: 'Pratiques', en: 'Practices' }, items: ['Microservices', 'SOLID', 'Code review', 'Scrum'] },
  { title: { fr: 'Outils', en: 'Tools' }, items: ['Claude Code', 'Git', 'Rider', 'VS Code'] },
];

export const languages: { name: Text; level: Text }[] = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'natif', en: 'native' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'courant', en: 'fluent' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'courant', en: 'fluent' } },
];

export const contact = {
  title: { fr: 'Parlons-en.', en: 'Let’s talk.' },
  copy: { fr: 'Copier', en: 'Copy' },
  copied: { fr: 'Copié', en: 'Copied' },
} satisfies Record<string, Text>;

export const footer = {
  source: { fr: 'Code source', en: 'Source code' },
} satisfies Record<string, Text>;
