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
  jobTitle: 'Associate Software Engineer',
  description:
    'Full-stack, forward-deployed, and applied AI engineer in Mount Lavinia, Sri Lanka. Ships commercial Laravel and React SaaS platforms, manual pgvector RAG and MCP systems, bare-SSH Linux infrastructure, and embedded hardware.',
  worksFor: {
    '@type': 'Organization',
    name: 'Think Tank Technologies (Pvt) Ltd',
  },
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'University of Colombo',
    department: { '@type': 'Organization', name: 'Department of Physics, Faculty of Science' },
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
    'Selected work, case studies, and CV of M.W. Teshan Sachintha Sampath across full-stack SaaS, applied AI, DevOps, and embedded hardware.',
  inLanguage: 'en',
  author: { '@id': PERSON_ID },
  publisher: { '@id': PERSON_ID },
};

export interface HomeFaq {
  q: string;
  lead?: string;
  bullets?: { label: string; text: string }[];
  links?: { label: string; href: string; external?: boolean; download?: string }[];
}

export const HOME_FAQS: HomeFaq[] = [
  {
    q: 'What roles are you looking for?',
    bullets: [
      {
        label: 'Target roles',
        text: 'Full-Stack Software Engineer, Forward-Deployed Engineer, and Applied AI Engineer.',
      },
      {
        label: 'Availability',
        text: 'Remote for international teams or hybrid in Sri Lanka (UTC+5:30).',
      },
    ],
  },
  {
    q: 'What have you built end-to-end?',
    lead: 'At Think Tank Technologies, I designed databases, built the applications and managed their servers.',
    bullets: [
      {
        label: 'Greenhouse',
        text: 'I redesigned the harvest screens twice after training the crew.',
      },
      {
        label: 'Casette AI',
        text: 'I built a support assistant for WordPress that answers in English, Sinhala and Tamil.',
      },
      {
        label: 'ZenPOS Desktop',
        text: 'I built a desktop till in C# and Avalonia that prints receipts directly.',
      },
      {
        label: 'Five solo builds',
        text: 'MoMo (multi-branch marketplace), Location Stocker (film location scouting), Accelerate (study-abroad comparison), Nirmali Invoicy (invoicing), and Exportly (B2B export trade).',
      },
    ],
  },
  {
    q: 'What’s your experience with applied AI?',
    bullets: [
      {
        label: 'Manual RAG pipeline',
        text: 'Built document chunking and retrieval from scratch on Casette AI using PostgreSQL and pgvector.',
      },
      {
        label: 'Cost-aware model routing',
        text: 'Tries free-tier models first and switches to paid APIs only when needed, alongside local Ollama embeddings tuned for shared VPS memory.',
      },
      {
        label: 'Live handoff & MCP',
        text: 'Added real-time human agent handoff over WebSockets and custom MCP integrations for client workflows.',
      },
    ],
  },
  {
    q: 'Do you handle DevOps and hardware?',
    bullets: [
      {
        label: 'Production Linux & DevOps',
        text: 'I manage Linux servers from initial SSH hardening and TLS to Docker, Podman, and GitHub Actions CI/CD.',
      },
      {
        label: 'Hardware & robotics',
        text: 'My BSc (Hons) Electronics & IT work at the University of Colombo covers KiCad PCB design, STM32/ESP32 robotics, and Raspberry Pi field hardware.',
      },
    ],
  },
  {
    q: 'How can I get your CV or contact you?',
    lead: 'Download my two-page CV or get in touch by email, GitHub or LinkedIn.',
    links: [
      { label: 'Download CV', href: '/cv/Teshan-Sachintha-CV.pdf', download: 'Teshan-Sachintha-CV.pdf' },
      { label: 'teshanss200@gmail.com', href: 'mailto:teshanss200@gmail.com' },
      { label: 'GitHub', href: 'https://github.com/TSSwork', external: true },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/teshan-sachintha-tsswork', external: true },
    ],
  },
];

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
