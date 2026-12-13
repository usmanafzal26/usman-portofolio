// ─────────────────────────────────────────────────────────────
//  Content for the whole site. Filled from Usman's CV.
//  Anything wrapped in [square brackets] renders as a highlighted
//  placeholder on the page, so unfinished details are easy to spot.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Usman Afzal',
  url: 'https://usman-afzal.vercel.app', // SINGLE source of truth — change it here once you know your real Vercel / custom domain
  title: 'Usman Afzal — Infrastructure, DevOps & Automation',
  description:
    'Usman Afzal is an IT professional focused on infrastructure, Linux and IBM AIX systems, DevOps, cloud technologies and automation. Explore projects, skills and background.',
  positioning: ['Infrastructure', 'DevOps', 'Cloud', 'System Administration', 'Automation'],

  email: 'usmanafzal26.it@gmail.com',
  linkedin: 'https://www.linkedin.com/in/usmanafzal00/',
  github: 'https://github.com/usmanafzal26',

  // Optional: paste the content value from Google Search Console's
  // "HTML tag" verification method here (leave empty until you have it).
  // Contact form (free): get an access key at https://web3forms.com by entering
  // the email address that should receive messages, then paste it here.
  formAccessKey: '6a89d384-2c1c-4b58-866f-cac3228c7508',

  googleVerification: '',
  bingVerification: '',
};

// One entry per page. Title/description are used for SEO on each page.
export const nav = [
  {
    id: 'about',
    label: 'About',
    path: '/about',
    desc: 'Who I am and how I approach technical problems.',
    title: 'About Usman Afzal — IT Professional in Infrastructure & DevOps',
    description:
      'About Usman Afzal, an IT professional from Pakistan with about two years of experience across DevOps, technical support and system operations on IBM AIX, Linux and cloud.',
  },
  {
    id: 'expertise',
    label: 'Expertise',
    path: '/expertise',
    desc: 'Systems, cloud, DevOps, automation, monitoring and AI.',
    title: 'Technical Expertise — Usman Afzal',
    description:
      'Technical expertise of Usman Afzal: IBM AIX, RHEL, Linux, Podman, Docker, AWS, CI/CD, Bash, Python, Prometheus and Grafana.',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    desc: 'A real AIX monitoring system and three honest works in progress.',
    title: 'Projects — Usman Afzal',
    description:
      'Projects by Usman Afzal: an IBM AIX monitoring system built with Prometheus, Grafana and Podman, plus Linux automation and CI/CD work in progress.',
  },
  {
    id: 'experience',
    label: 'Experience',
    path: '/experience',
    desc: 'DevOps, technical support and system operations roles.',
    title: 'Work Experience — Usman Afzal',
    description:
      'Work experience of Usman Afzal: DevOps Engineer Intern at Arcana Info, Technical Support Engineer at Breiriach LTD and System Operation Engineer (MTO) at NCCPL.',
  },
  {
    id: 'certifications',
    label: 'Certifications',
    path: '/certifications',
    desc: 'Professional certifications, verifiable on Credly.',
    title: 'Certifications — Usman Afzal',
    description:
      'Professional certifications earned by Usman Afzal, each verifiable on Credly.',
  },
  {
    id: 'contact',
    label: 'Contact',
    path: '/contact',
    desc: 'Email, LinkedIn and GitHub.',
    title: 'Contact Usman Afzal',
    description:
      'Contact Usman Afzal about DevOps, cloud, Linux and system administration opportunities or automation collaborations.',
  },
];

// Legend for skill levels. These describe WHERE a tool has been used,
// not a proficiency score — no percentages on purpose.
export const levels = {
  hands: { label: 'Hands-on', note: 'Used in real work' },
  practising: { label: 'Practising', note: 'Internship, personal projects & labs' },
  learning: { label: 'Learning', note: 'Actively studying' },
};

export const skillGroups = [
  {
    id: 'systems',
    title: 'Systems',
    blurb: 'The operating-system and hardware layer where my professional work has been.',
    icon: 'server',
    items: [
      { name: 'IBM AIX', level: 'hands' },
      { name: 'IBM Power servers', level: 'hands' },
      { name: 'RHEL', level: 'hands' },
      { name: 'Linux administration', level: 'hands' },
      { name: 'Enterprise storage & backup', level: 'hands' },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud',
    blurb: 'Cloud infrastructure and services across AWS, Azure and Google Cloud.',
    icon: 'cloud',
    items: [
      { name: 'AWS', level: 'practising' },
      { name: 'Azure', level: 'practising' },
      { name: 'Google Cloud', level: 'practising' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps',
    blurb: 'Podman is in daily use; pipelines and orchestration are my growth area.',
    icon: 'infinity',
    items: [
      { name: 'Podman', level: 'hands' },
      { name: 'Docker', level: 'practising' },
      { name: 'Git', level: 'practising' },
      { name: 'GitHub Actions', level: 'practising' },
      { name: 'Jenkins', level: 'practising' },
      { name: 'CI/CD pipelines', level: 'practising' },
      { name: 'Kubernetes', level: 'learning' },
    ],
  },
  {
    id: 'automation',
    title: 'Automation',
    blurb: 'Scripting repeatable operations instead of repeating them by hand.',
    icon: 'terminal',
    items: [
      { name: 'Shell / Bash scripting', level: 'hands' },
      { name: 'Python', level: 'hands' },
      { name: 'Cron scheduling', level: 'hands' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring',
    blurb: 'Making infrastructure state visible in one place.',
    icon: 'pulse',
    items: [
      { name: 'Prometheus', level: 'hands' },
      { name: 'Grafana', level: 'hands' },
      { name: 'Infrastructure monitoring', level: 'hands' },
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    blurb: 'Exploring where LLMs can make operational work smarter.',
    icon: 'spark',
    items: [
      { name: 'AI tools & LLMs', level: 'practising' },
      { name: 'Intelligent automation', level: 'learning' },
    ],
  },
];

export const approach = [
  {
    id: 'understand',
    title: 'Understand the problem',
    short: 'Understand',
    text: 'Start with the real operational pain, not the tool. What is slow, repetitive or invisible today, and who feels it?',
    applied: 'Server health was reported through manual weekly nmon and Excel reporting, so the picture was always out of date.',
  },
  {
    id: 'design',
    title: 'Design the solution',
    short: 'Design',
    text: 'Pick the simplest architecture that solves it, prefer open-source and boring technology, and decide how the pieces talk.',
    applied: 'Collector scripts on each AIX host, Pushgateway, Prometheus and Grafana on a central RHEL server, all containerised with Podman.',
  },
  {
    id: 'automate',
    title: 'Automate the workflow',
    short: 'Automate',
    text: 'Turn the manual routine into a script or pipeline so it runs the same way every time without anyone remembering to do it.',
    applied: 'Shell scripts run by cron collect CPU, memory and filesystem metrics and push them automatically.',
  },
  {
    id: 'monitor',
    title: 'Monitor the result',
    short: 'Monitor',
    text: 'If it matters, make it observable. Dashboards and checks tell you whether the solution is actually working.',
    applied: 'Grafana dashboards with a server-selection dropdown give a live, single-pane-of-glass view.',
  },
  {
    id: 'improve',
    title: 'Improve continuously',
    short: 'Improve',
    text: 'Review what the monitoring shows, remove friction, document what was learned, and feed it back into the next iteration.',
    applied: 'Every project here is written up honestly, including what is still planned.',
  },
];

export const principles = [
  {
    title: 'Fix the workflow, not just the symptom',
    text: 'The best operational fix removes the need for the repetitive task, rather than doing it faster.',
  },
  {
    title: 'Make systems observable',
    text: 'I like infrastructure whose state is visible in one place instead of discovered server by server.',
  },
  {
    title: 'Learn by building',
    text: 'I learn new tools by putting them in real, documented projects — and I label what is finished and what is not.',
  },
];

// Work experience only, oldest first.
export const experience = [
  {
    kind: 'work',
    period: 'Oct 2024 – Dec 2024 · Karachi',
    title: 'DevOps Engineer Intern',
    org: 'Arcana Info',
    points: [
      'Built and managed containerised applications with Docker, with basic Kubernetes orchestration concepts.',
      'Wrote and updated Bash automation scripts.',
      'Assisted with building and troubleshooting CI/CD pipelines using GitHub Actions and Jenkins.',
      'Supported provisioning and monitoring of AWS cloud resources.',
    ],
  },
  {
    kind: 'work',
    period: 'Dec 2024 – Dec 2025 · Remote',
    title: 'Technical Support Engineer',
    org: 'Breiriach LTD (Scotland, UK)',
    points: [
      'Supported cloud and network infrastructure for multinational clients under strict SLAs.',
      'Configured and optimised enterprise wireless networks, working with a carrier NOC to validate secure network configurations.',
      'Administered Linux systems, including user management and access control.',
      'Led troubleshooting of complex cloud and infrastructure issues and documented resolutions for future support.',
    ],
  },
  {
    kind: 'work',
    period: 'Dec 2025 – Aug 2026',
    title: 'System Operation Engineer (MTO)',
    org: 'National Clearing Company of Pakistan (NCCPL)',
    points: [
      'Administered IBM Power 8/10 servers and AIX systems, including performance tuning and proactive troubleshooting for national clearing infrastructure.',
      'Used Podman containers on Power hardware to improve deployment consistency.',
      'Operated Huawei OceanStor storage, IBM tape libraries and Dell EMC Data Domain for data provisioning, backup and disaster recovery.',
      'Configured and monitored infrastructure metrics with Prometheus and Grafana, including the AIX monitoring project featured above.',
    ],
  },
];

// ───────────── Page copy (edit here) ─────────────
export const hero = {
  badge: 'Open to relevant opportunities',
  line1: ['Engineering', 'Reliable', 'Systems.'],
  line2: ['Automating', 'What', 'Matters.'],
  intro:
    'I’m **Usman Afzal** — an IT professional focused on infrastructure, Linux systems, DevOps, cloud technologies and automation.',
};

export const about = {
  title: 'Infrastructure, systems and automation.',
  paragraphs: [
    'I’m an IT professional with roughly **two years of experience** across DevOps, technical support and system operations, most recently as a System Operations Engineer (MTO) at the National Clearing Company of Pakistan. My hands-on work there was **primarily on IBM AIX and IBM Power servers** — the kind of day-to-day operations that teach you how production systems behave and what happens when nobody can see inside them.',
    'That experience pointed me at **infrastructure monitoring**. Instead of manual weekly nmon and Excel reports, I built a live setup where shell collectors on AIX push metrics to Prometheus, with Prometheus and Grafana running in Podman on RHEL to show server health in one place.',
    'I enjoy solving real operational problems with practical automation, and I document what I build so that it can be understood, repeated and improved.',
  ],
  facts: [
    ['Experience', 'About two years across DevOps, technical support and system operations'],
    ['Education', 'BS Software Engineering · Iqra National University'],
  ],
};

export const contact = {
  heading: 'Let’s Build Something',
  accent: 'That Works Better.',
};

// ───────────── Certifications ─────────────
// Add one object per certificate. `url` = your public Credly badge link
// (e.g. https://www.credly.com/badges/....). Leave it '' until you have it —
// the card then shows "verification link coming soon" instead of a link.
export const certifications = [
  {
    name: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: '2023',
    url: 'https://www.credly.com/earner/earned/badge/92ba7074-5d6d-41fd-8973-07a00c10bd9c',
  },

  {
    name: 'CCNA: Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco',
    date: '2024',
    url: 'https://www.credly.com/earner/earned/badge/2ab2b661-07e8-4c77-b0c1-21c146a89c51',
  },
];

