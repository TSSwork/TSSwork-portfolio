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
  a: string;
  lead?: string;
  bullets?: { label: string; text: string }[];
  links?: { label: string; href: string; external?: boolean; download?: string }[];
}

export const HOME_FAQS: HomeFaq[] = [
  {
    q: 'What roles are you looking for?',
    a: 'Full-Stack Software Engineer, Forward-Deployed Engineer, and Applied AI Engineer roles. I am available remotely for international teams or hybrid in Sri Lanka (UTC+5:30).',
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
    a: 'At Think Tank Technologies, I was the primary engineer on Greenhouse (a farm operations platform) and Casette AI (a multilingual WordPress support chatbot), and I built the ZenPOS desktop receipt-printing client in C#/.NET 8. I also delivered five commercial products solo, including MoMo Marketplace and Location Stocker.',
    lead: 'At Think Tank Technologies, I owned production products from schema to deployment:',
    bullets: [
      {
        label: 'Greenhouse',
        text: 'Farm operations SaaS built for growers and onsite crews, reshaped directly from worker training.',
      },
      {
        label: 'Casette AI',
        text: 'Multilingual AI support chatbot platform for WordPress and web teams.',
      },
      {
        label: 'ZenPOS Desktop',
        text: 'Native C#/.NET 8 Avalonia POS app built for direct receipt-printer control.',
      },
      {
        label: 'Five solo builds',
        text: 'MoMo (multi-branch marketplace), Location Stocker (inventory tracking), Accelerate (study-abroad comparison), Nirmali Invoicy (invoicing), and Exportly (B2B export trade).',
      },
    ],
  },
  {
    q: 'What’s your experience with applied AI?',
    a: 'On Casette AI, I built the retrieval pipeline myself using PostgreSQL and pgvector, with LLM routing that tries free models before paid ones. I also added live human handoff and custom MCP integrations.',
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
    a: 'Yes. I manage production Linux servers end-to-end, from initial SSH hardening to Docker and CI/CD. My BSc (Hons) work in Electronics & IT at the University of Colombo includes KiCad PCB design, STM32/ESP32 robotics, and Raspberry Pi projects.',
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
    a: 'Download my CV from the top of the page, email me at teshanss200@gmail.com, or find me on GitHub (github.com/TSSwork) and LinkedIn (linkedin.com/in/teshan-sachintha-tsswork).',
    lead: 'Grab my 2-page PDF CV from the top of the page, or reach me directly:',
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
