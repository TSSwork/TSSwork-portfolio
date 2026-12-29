export const SITE_URL = 'https://teshanss.pages.dev';
export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const PERSON_NODE = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: 'M.W. Teshan Sachintha Sampath',
  alternateName: ['Teshan Sachintha', 'TSSwork'],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/share.png`,
  email: 'mailto:teshanss200@gmail.com',
  telephone: '+94-77-370-1884',
  jobTitle: 'Associate Software Engineer (Acting Technical Lead)',
  description:
    'Full-stack, forward-deployed, and applied AI engineer in Mount Lavinia, Sri Lanka. Ships commercial Laravel and React SaaS platforms, manual pgvector RAG and MCP systems, bare-SSH Linux infrastructure, and embedded hardware.',
  worksFor: {
    '@type': 'Organization',
    name: 'Think Tank Technologies (Pvt) Ltd',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Colombo',
    department: 'Department of Physics, Faculty of Science',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mount Lavinia',
    addressRegion: 'Western Province',
    addressCountry: 'LK',
  },
  sameAs: [
    'https://github.com/TSSwork',
    'https://www.linkedin.com/in/teshan-sachintha-tsswork',
  ],
  knowsAbout: [
    'Full-Stack Software Engineering',
    'Forward-Deployed Engineering',
    'Applied AI Engineering',
    'Laravel',
    'React',
    'TypeScript',
    'Java Spring Boot',
    'C# .NET 8',
    'Avalonia UI',
    'Go',
    'Rust',
    'Retrieval-Augmented Generation',
    'PostgreSQL pgvector',
    'Ollama',
    'Model Context Protocol',
    'Linux VPS Administration',
    'Docker',
    'Podman',
    'Embedded Systems',
    'KiCad PCB Design',
    'Robotics',
  ],
};

export const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: 'Teshan Sachintha — Engineering Portfolio',
  description:
    'Selected work, case studies, and role-tailored CVs of M.W. Teshan Sachintha Sampath across full-stack SaaS, applied AI, DevOps, and embedded hardware.',
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
};

export const HOME_FAQS = [
  {
    q: 'What roles is Teshan Sachintha available for?',
    a: 'Teshan is open to Full-Stack Software Engineer, Forward-Deployed Engineer, and Applied AI Engineer roles—working remotely for international teams or hybrid in Sri Lanka (UTC+5:30).',
  },
  {
    q: 'What production systems has Teshan owned end-to-end?',
    a: 'At Think Tank Technologies, Teshan acted as primary engineer on Greenhouse (600+ commits, 190+ migrations, 91 tests) and Casette AI (274 commits, 85 tests), built the ZenPOS C#/.NET 8 Avalonia desktop client, and delivered five commercial products solo: Location Stocker (417 commits), MoMo Marketplace, Accelerate, Nirmali Invoicy, and Exportly.',
  },
  {
    q: 'How does Teshan approach applied AI, RAG, and MCP systems?',
    a: 'On Casette AI, Teshan built manual document chunking and PostgreSQL pgvector retrieval without paid RAG SaaS wrappers, paired with hybrid free-first/paid-fallback LLM routing, an admin Ollama RAM keep-alive switch for shared VPS hosting, Reverb live human handoff, and custom Model Context Protocol (MCP) integrations.',
  },
  {
    q: 'What DevOps, cloud, and hardware experience does Teshan bring?',
    a: 'Teshan manages company production Linux servers solo starting from bare SSH—handling hardening, Caddy/Nginx SSL/TLS, Docker, Podman, Redis queues, and GitHub Actions CI/CD—alongside BSc (Hons) Electronics & IT work at the University of Colombo spanning KiCad PCBs (ATmega328P RF Observer), STM32/ESP32 robotics, Raspberry Pi 4 (RodentCam), and 3D-printed optics.',
  },
  {
    q: 'Where can hiring teams download Teshan’s CV or get in touch?',
    a: 'Three role-tailored 2-page PDF CVs (Full-Stack, Forward-Deployed, and Applied AI) are directly downloadable on this site, and Teshan can be reached at teshanss200@gmail.com, github.com/TSSwork, or linkedin.com/in/teshan-sachintha-tsswork.',
  },
];

export function parseProjectDate(year?: string): string {
  if (!year) return '2025-06-01';
  const match = year.match(/(20\d{2})(?:[^0-9]+(20\d{2}))?/);
  if (!match) return '2025-06-01';
  const latest = match[2] || match[1];
  return `${latest}-06-01`;
}

export function buildJsonLd(extraNodes: Record<string, unknown>[] = []) {
  return {
    '@context': 'https://schema.org',
    '@graph': [PERSON_NODE, WEBSITE_NODE, ...extraNodes],
  };
}

export function buildBreadcrumb(items: { name: string; url: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
