import type {
  ArchitectureNode,
  CareerFocusTrack,
  Certificate,
  Education,
  EnrichedProject,
  Experience,
  Profile,
  Project,
  Skill,
} from '../types/portfolio';

export const EDITABLE_LINKS = {
  email: 'gprakyathsshetty@gmail.com',
  githubUrl: 'https://github.com/prakyath-shetty',
  linkedinUrl: 'https://www.linkedin.com/in/g-prakyath-s-shetty-ab4519395',
  resumeUrl: '', // Place resume.pdf inside frontend/public/ and set '/resume.pdf' when ready
};

export const ACADEMIC_STATUS = {
  college: 'Dayananda Sagar College of Engineering, Bengaluru',
  degree: 'Bachelor of Engineering (B.E.)',
  department: 'Information Science and Engineering',
  currentStatus: '3rd Year, 5th Semester',
  expectedGraduation: '2028',
  pucScore: '94.67%',
  sslcScore: '96.48%',
};

export const FALLBACK_PROFILE: Profile = {
  id: 1,
  name: 'G. Prakyath S. Shetty',
  headline: 'Full-Stack Developer | Backend & DevOps Enthusiast',
  bio: 'Information Science & Engineering undergraduate at DSCE, Bengaluru (Class of 2028) building REST APIs, multi-tenant billing backends, and real-time incident platforms using Java, Spring Boot, Node.js, and PostgreSQL.',
  location: 'Karnataka, India',
  email: EDITABLE_LINKS.email,
  phone: null,
  githubUrl: EDITABLE_LINKS.githubUrl,
  linkedinUrl: EDITABLE_LINKS.linkedinUrl,
  resumeUrl: EDITABLE_LINKS.resumeUrl || null,
  profileImageUrl: null,
};

export const ABOUT_PARAGRAPHS: string[] = [
  'Information Science and Engineering undergraduate at Dayananda Sagar College of Engineering, Bengaluru (Class of 2028), focused on Full-Stack Development, Backend Engineering, and DevOps.',
  'I started by building web applications and REST backends with JavaScript, Node.js, Express, PostgreSQL, and MongoDB, and am now deepening my backend engineering in Java 21, Spring Boot 4, containerization, and cloud fundamentals.',
  'I learn through end-to-end engineering projects—moving systems cleanly across database schemas, real-time sockets, authentication layers, and container workflows.',
];

export const PROFESSIONAL_OBJECTIVE = [
  'Aiming for Backend Engineering and Java Full-Stack roles where maintainable APIs, structured data integrity, and reliable deployment workflows matter.',
  'Currently advancing practical experience across Java 21, Spring Boot, PostgreSQL, MongoDB, Docker, and cloud infrastructure.',
];

export const PROFESSIONAL_INTERESTS: string[] = [
  'Java Full-Stack Development',
  'Backend Engineering',
  'REST API Development',
  'Cloud Computing',
  'DevOps Engineering',
  'Database Management',
  'System Design',
  'Microservices Architecture',
  'CI/CD Automation',
  'Cloud Infrastructure',
];

export const SKILL_TIERS = {
  comfortable: [
    'JavaScript',
    'Python',
    'C',
    'C++',
    'SQL',
    'React.js',
    'Node.js',
    'Express.js',
    'MongoDB',
    'PostgreSQL',
    'SQLite',
    'REST APIs',
    'Git & GitHub',
    'Postman',
    'Docker fundamentals',
    'Supabase',
    'TypeScript',
  ],
  learning: [
    'Java',
    'Spring Boot',
    'Advanced Java',
    'Backend architecture',
    'DSA using Java (Striver A2Z)',
    'AWS Cloud Fundamentals',
  ],
  roadmap: [
    'Spring Security',
    'Microservices',
    'Kubernetes',
    'Jenkins',
    'Terraform',
    'Ansible',
    'AWS advanced services',
    'Prometheus',
    'Grafana',
    'CI/CD automation',
  ],
};

export const CAREER_FOCUS_TRACKS: CareerFocusTrack[] = [
  {
    id: 'java-fullstack',
    title: 'Java Full-Stack Development',
    subtitle: 'Backend Core + Modern Frontend',
    summary:
      'Building Spring Boot services in Java 21 alongside structured React and TypeScript interfaces.',
    groups: [
      {
        label: 'Java & Spring Ecosystem Focus',
        items: [
          { title: 'Java 21 & Core Java', glyph: 'JV', projectSkill: 'Java 21' },
          { title: 'OOP & Collections Framework', glyph: 'OO' },
          { title: 'Exception Handling & Multithreading', glyph: 'EH' },
          { title: 'Spring Boot & Spring MVC', glyph: 'SB', projectSkill: 'Spring Boot 4' },
          { title: 'Spring Data JPA & Hibernate', glyph: 'JP' },
          { title: 'Spring Security & JWT Auth', glyph: 'JW', projectSkill: 'JWT' },
          { title: 'REST API Development', glyph: 'RS', projectSkill: 'REST APIs' },
          { title: 'Microservices Architecture', glyph: 'MS' },
          {
            title: 'Build & Testing Tooling',
            glyph: 'MV',
            subItems: ['Maven', 'JUnit', 'Mockito'],
          },
        ],
      },
      {
        label: 'Frontend Stack',
        items: [
          { title: 'HTML5 & CSS3', glyph: 'HT', projectSkill: 'HTML5' },
          { title: 'JavaScript & TypeScript', glyph: 'TS', projectSkill: 'TypeScript' },
          { title: 'React.js', glyph: 'RE', projectSkill: 'React' },
          { title: 'Responsive Web Design', glyph: 'UI' },
        ],
      },
    ],
  },
  {
    id: 'backend-engineering',
    title: 'Backend Engineering',
    subtitle: 'APIs, Data Integrity & System Design',
    summary:
      'Designing structured REST APIs, relational and NoSQL schemas, auth workflows, real-time sockets, and idempotent billing services.',
    groups: [
      {
        label: 'Architecture & Security',
        items: [
          { title: 'RESTful API Design', glyph: 'AP', projectSkill: 'REST APIs' },
          { title: 'Backend Architecture', glyph: 'BA', projectSkill: 'Express.js' },
          { title: 'Authentication & Authorization', glyph: 'AU' },
          { title: 'JWT & RBAC', glyph: 'RB', projectSkill: 'JWT' },
          { title: 'API Security & Validation', glyph: 'SC' },
          { title: 'WebSockets & Real-Time Events', glyph: 'WS', projectSkill: 'STOMP / WebSockets' },
          { title: 'Idempotency & Webhooks', glyph: 'ID' },
          { title: 'Caching & System Design', glyph: 'SD' },
        ],
      },
      {
        label: 'Databases & Persistence',
        items: [
          { title: 'Database Design', glyph: 'DD' },
          { title: 'PostgreSQL & SQL', glyph: 'PG', projectSkill: 'PostgreSQL' },
          { title: 'MongoDB (NoSQL)', glyph: 'MG', projectSkill: 'MongoDB' },
          { title: 'SQLite', glyph: 'SQ' },
          { title: 'Query Optimization', glyph: 'QO' },
          { title: 'External API Integration', glyph: 'EI' },
        ],
      },
    ],
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud Engineering',
    subtitle: 'Containers, AWS & Automation Roadmap',
    summary:
      'Applying Docker containerization in projects while building cloud, orchestration, CI/CD, and observability skills.',
    groups: [
      {
        label: 'Containers, Cloud & Orchestration',
        items: [
          {
            title: 'Docker',
            glyph: 'DK',
            subItems: ['Images', 'Containers', 'Dockerfile', 'Compose', 'Hub'],
            projectSkill: 'Docker',
          },
          {
            title: 'AWS',
            glyph: 'AW',
            subItems: ['IAM', 'EC2', 'S3', 'VPC', 'RDS', 'ALB', 'Auto Scaling', 'Route 53', 'ECR', 'ECS', 'EKS', 'CloudWatch'],
          },
          {
            title: 'Kubernetes',
            glyph: 'K8',
            subItems: ['Pods', 'Deployments', 'Services', 'ConfigMaps', 'Secrets', 'Helm'],
          },
        ],
      },
      {
        label: 'CI/CD, IaC, Monitoring & Linux',
        items: [
          { title: 'GitHub Actions & Jenkins', glyph: 'CI' },
          { title: 'Terraform & Ansible', glyph: 'IA' },
          { title: 'Prometheus & Grafana', glyph: 'OB' },
          {
            title: 'Linux & Networking',
            glyph: 'LN',
            subItems: ['Linux', 'Bash', 'SSH', 'DNS', 'HTTP/HTTPS', 'TCP/IP'],
          },
          { title: 'Git Branching & Pull Requests', glyph: 'GT' },
        ],
      },
    ],
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  { id: 1, name: 'JavaScript', category: 'Comfortable', sortOrder: 1 },
  { id: 2, name: 'TypeScript', category: 'Comfortable', sortOrder: 2 },
  { id: 3, name: 'Python', category: 'Comfortable', sortOrder: 3 },
  { id: 4, name: 'C', category: 'Comfortable', sortOrder: 4 },
  { id: 5, name: 'C++', category: 'Comfortable', sortOrder: 5 },
  { id: 6, name: 'SQL', category: 'Comfortable', sortOrder: 6 },
  { id: 7, name: 'React.js', category: 'Comfortable', sortOrder: 7 },
  { id: 8, name: 'Node.js', category: 'Comfortable', sortOrder: 8 },
  { id: 9, name: 'Express.js', category: 'Comfortable', sortOrder: 9 },
  { id: 10, name: 'MongoDB', category: 'Comfortable', sortOrder: 10 },
  { id: 11, name: 'PostgreSQL', category: 'Comfortable', sortOrder: 11 },
  { id: 12, name: 'SQLite', category: 'Comfortable', sortOrder: 12 },
  { id: 13, name: 'REST APIs', category: 'Comfortable', sortOrder: 13 },
  { id: 14, name: 'Git & GitHub', category: 'Comfortable', sortOrder: 14 },
  { id: 15, name: 'Postman', category: 'Comfortable', sortOrder: 15 },
  { id: 16, name: 'Docker fundamentals', category: 'Comfortable', sortOrder: 16 },
  { id: 17, name: 'Supabase', category: 'Comfortable', sortOrder: 17 },
  { id: 18, name: 'Java', category: 'Currently Learning', sortOrder: 18 },
  { id: 19, name: 'Spring Boot', category: 'Currently Learning', sortOrder: 19 },
  { id: 20, name: 'Advanced Java', category: 'Currently Learning', sortOrder: 20 },
  { id: 21, name: 'Backend architecture', category: 'Currently Learning', sortOrder: 21 },
  { id: 22, name: 'DSA using Java', category: 'Currently Learning', sortOrder: 22 },
  { id: 23, name: 'AWS Cloud Fundamentals', category: 'Currently Learning', sortOrder: 23 },
];

export const FALLBACK_EXPERIENCE: Experience[] = [
  {
    id: 1,
    company: 'FlyRankAI',
    role: 'Backend AI Engineering Intern',
    description:
      'Gained hands-on backend engineering and REST API development experience, focusing on backend application logic, API design, and structured data management.',
    startDate: '2026-06-01',
    endDate: null,
    isCurrent: true,
    sortOrder: 1,
  },
];

export const FALLBACK_EDUCATION: Education[] = [
  {
    id: 1,
    institution: 'Dayananda Sagar College of Engineering, Bengaluru, Karnataka',
    degree: 'Bachelor of Engineering (B.E.)',
    field: 'Information Science and Engineering',
    startDate: '2024-01-01',
    endDate: '2028-01-01',
    grade: '3rd Year · 5th Semester (Expected 2028)',
    description:
      'Currently pursuing B.E. in Information Science and Engineering with focus on Full-Stack Development, Backend Engineering, Databases, and DevOps.',
    sortOrder: 1,
  },
  {
    id: 2,
    institution: 'Pre-University College (PUC)',
    degree: 'Pre-University Course (12th)',
    field: 'Science & Mathematics',
    startDate: '2022-01-01',
    endDate: '2024-01-01',
    grade: '94.67%',
    description: 'Completed Pre-University Course with 94.67% aggregate.',
    sortOrder: 2,
  },
  {
    id: 3,
    institution: 'Secondary School (SSLC)',
    degree: 'SSLC (10th Standard)',
    field: null,
    startDate: null,
    endDate: '2022-01-01',
    grade: '96.48%',
    description: 'Completed SSLC examination with 96.48% aggregate.',
    sortOrder: 3,
  },
];

export const FALLBACK_CERTIFICATES: Certificate[] = [
  {
    id: 1,
    name: 'Backend AI Engineering Internship Certificate',
    issuer: 'FlyRankAI',
    issueDate: '2026-09-07',
    credentialUrl: null, // Verification URL (https://internship.flyrank.ai/verify) awaiting confirmation
    certificateUrl: null,
    description:
      'Certificate of Completion for the Backend AI Engineering Internship Program (ID: FR-D11-3BCCE-3F287 · Issued Sep 7, 2026).',
    sortOrder: 1,
    badgeText: 'Issued Sep 2026',
    periodLabel: 'ID: FR-D11-3BCCE-3F287',
    credentialNote: 'Verification portal confirmation pending',
    topics: ['Backend Engineering', 'REST API Development', 'Structured Data'],
  },
  {
    id: 2,
    name: 'Database Management System',
    issuer: 'NPTEL · IIT Kharagpur',
    issueDate: '2026-09-01',
    credentialUrl: null,
    certificateUrl: null,
    description:
      'Elite certification with a consolidated score of 60% (Online Assignments: 23.13/25, Proctored Exam: 36/75 · 8-week course, Jul–Sep 2026).',
    sortOrder: 2,
    badgeText: 'Elite · 60%',
    periodLabel: 'Jul–Sep 2026 · 8 Weeks',
    credentialNote: 'Roll No: NPTEL26CS117S352202138',
    topics: ['Relational Modeling', 'Normalization', 'SQL Querying', 'Transactions & Indexing'],
  },
];

export const ALLOWED_PROJECT_SLUGS = [
  'aeris',
  'cryptocurrency-portfolio-tracker',
  'usage-metering-billing-system',
];

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'AERIS',
    slug: 'aeris',
    shortDescription:
      'AI-Assisted Emergency Response and Incident Support System',
    description:
      'Disaster management and emergency response platform enabling citizens to submit GPS-pinned SOS reports and helping authorities coordinate incident triage, resource discovery, and status tracking. Migrated from an initial Node.js/Express server to Java 21 and Spring Boot 4 backed by MongoDB.',
    problem:
      'During emergencies, fragmented reporting delays coordination, obscures nearby hospitals/shelters, and makes real-time status tracking difficult across citizens and response authorities.',
    solution:
      'Built a centralized reporting and coordination system with React/TypeScript/Leaflet maps, multilingual UI (English, Kannada, Hindi), JWT & role-based dashboards, STOMP/SockJS updates, Ollama advisory incident analysis, Geoapify nearby-resource lookup, and Spring Security controls.',
    architecture:
      'React 19 + TypeScript + Vite (Leaflet, STOMP/SockJS) → Java 21 + Spring Boot 4 + Spring Security (JWT, Ollama, Geoapify) → MongoDB.',
    githubUrl: null, // Private repository: prakyath-shetty/AERIS-Disaster-Management-System
    demoUrl: null,
    imageUrl: null,
    featured: true,
    status: 'ACTIVE',
    sortOrder: 1,
    technologies: [
      { id: 1, projectId: 1, name: 'Java 21', category: 'Backend' },
      { id: 2, projectId: 1, name: 'Spring Boot 4', category: 'Backend' },
      { id: 3, projectId: 1, name: 'React', category: 'Frontend' },
      { id: 4, projectId: 1, name: 'TypeScript', category: 'Frontend' },
      { id: 5, projectId: 1, name: 'MongoDB', category: 'Databases' },
      { id: 6, projectId: 1, name: 'JWT', category: 'Security' },
      { id: 7, projectId: 1, name: 'STOMP / WebSockets', category: 'Communication' },
      { id: 8, projectId: 1, name: 'Ollama', category: 'AI' },
      { id: 9, projectId: 1, name: 'Geoapify', category: 'Maps' },
      { id: 10, projectId: 1, name: 'Leaflet', category: 'Maps' },
      { id: 11, projectId: 1, name: 'Docker', category: 'DevOps' },
    ],
  },
  {
    id: 2,
    title: 'Cryptocurrency Portfolio Tracker',
    slug: 'cryptocurrency-portfolio-tracker',
    shortDescription:
      'CryptoTrack — Unified crypto holdings, live markets, alerts & exchange history platform',
    description:
      'Full-stack cryptocurrency portfolio platform combining holdings monitoring, exchange trade sync, watchlists, price alerts, and market news. Uses a cached CoinGecko backend proxy and PostgreSQL storage on Render with Firebase Auth and Resend email alerts.',
    problem:
      'Tracking digital asset holdings, exchange trade history, watchlists, and price alerts across disconnected tools makes portfolio monitoring fragmented.',
    solution:
      'Built a dark-themed multi-page web dashboard hosted on Vercel connected to a Node.js and Express REST API on Render with PostgreSQL persistence, cached CoinGecko market endpoints, Firebase authentication, and Resend email alerts.',
    architecture:
      'HTML5 / CSS3 / JavaScript Client (Vercel) + Firebase Auth → Node.js & Express REST API (Render, CoinGecko Proxy, Resend) → PostgreSQL.',
    githubUrl: 'https://github.com/prakyath-shetty/crypto-zip-fresh',
    demoUrl: 'https://crypto-zip-fresh-chi.vercel.app',
    imageUrl: null,
    featured: false,
    status: 'COMPLETED',
    sortOrder: 2,
    technologies: [
      { id: 12, projectId: 2, name: 'HTML5', category: 'Frontend' },
      { id: 13, projectId: 2, name: 'CSS3', category: 'Frontend' },
      { id: 14, projectId: 2, name: 'JavaScript', category: 'Languages' },
      { id: 15, projectId: 2, name: 'Node.js', category: 'Backend' },
      { id: 16, projectId: 2, name: 'Express.js', category: 'Backend' },
      { id: 17, projectId: 2, name: 'PostgreSQL', category: 'Databases' },
      { id: 18, projectId: 2, name: 'Firebase Auth', category: 'Auth' },
      { id: 19, projectId: 2, name: 'CoinGecko Proxy', category: 'External API' },
      { id: 20, projectId: 2, name: 'Resend', category: 'Email' },
    ],
  },
  {
    id: 3,
    title: 'Usage Metering and Billing System',
    slug: 'usage-metering-billing-system',
    shortDescription:
      'Multi-tenant API usage metering, quota enforcement & usage-based billing backend',
    description:
      'Multi-tenant backend API built with Node.js, Express 5, and PostgreSQL for recording API and token usage events, calculating tiered usage costs, enforcing monthly plan quotas (HTTP 429), handling Idempotency-Key retries, and verifying mock payment webhooks.',
    problem:
      'Usage-based API billing pipelines must prevent duplicate event charges under retries, enforce Free/Pro monthly request and token quotas, and safeguard webhook subscription transitions.',
    solution:
      'Implemented SQL-migrated PostgreSQL tables (`tenants`, `plans`, `subscriptions`, `usage_events`, `payment_webhook_events`), idempotent request/webhook processing, token-aware cost billing, Docker Compose setup, and automated tests (`node --test`).',
    architecture:
      'Tenant Clients → Node.js & Express 5 API (Idempotency-Key + Monthly Quota Check + Signed Mock Webhooks) → PostgreSQL (Dockerized).',
    githubUrl: 'https://github.com/prakyath-shetty/flyrank-capstone-metering-billing',
    demoUrl: null,
    imageUrl: null,
    featured: false,
    status: 'COMPLETED',
    sortOrder: 3,
    technologies: [
      { id: 21, projectId: 3, name: 'Node.js', category: 'Backend' },
      { id: 22, projectId: 3, name: 'Express.js', category: 'Backend' },
      { id: 23, projectId: 3, name: 'PostgreSQL', category: 'Databases' },
      { id: 24, projectId: 3, name: 'Docker', category: 'DevOps' },
      { id: 25, projectId: 3, name: 'REST APIs', category: 'Backend' },
    ],
  },
];

interface ProjectSupplement {
  categoryLabel: string;
  domain: 'Full-Stack' | 'Backend';
  isPrivateRepo?: boolean;
  features: string[];
  architectureSummary: { label: string; value: string }[];
  architectureNodes: ArchitectureNode[];
  migrationNote?: string;
}

const PROJECT_SUPPLEMENTS: Record<string, ProjectSupplement> = {
  aeris: {
    categoryLabel: 'Full-Stack Development | Backend Engineering | Emergency Management',
    domain: 'Full-Stack',
    isPrivateRepo: true,
    migrationNote:
      'Architecture Evolution: Migrated backend from Node.js/Express to Java 21, Spring Boot 4, and Spring Security with MongoDB persistence while retaining the React + TypeScript + Vite frontend.',
    features: [
      'Citizen SOS reporting with GPS coordinates and interactive Leaflet pin fallback',
      'Authority/admin dashboard with incident filtering, status updates, and escalation rules',
      'JWT authentication, role-based access control, and SOS intake rate limiting',
      'STOMP/SockJS real-time update infrastructure and notification tracking',
      'Asynchronous Ollama advisory incident analysis and Geoapify nearby resource lookup',
      'Multilingual citizen UI (English, Kannada, Hindi) backed by MongoDB & JUnit tests',
    ],
    architectureSummary: [
      { label: 'Frontend', value: 'React 19 · TS · Vite' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 4' },
      { label: 'Database', value: 'MongoDB' },
    ],
    architectureNodes: [
      {
        id: 'frontend',
        layer: '01 · FRONTEND',
        title: 'Citizen & Authority UI',
        tech: 'React 19 · TypeScript · Vite · Leaflet',
        detail:
          'Multilingual UI (English, Kannada, Hindi) for SOS reporting, map pin selection, authority dispatch filters, and STOMP/SockJS updates.',
      },
      {
        id: 'backend',
        layer: '02 · SPRING BOOT API',
        title: 'Java 21 Service & Security',
        tech: 'Java 21 · Spring Boot 4 · JWT · Ollama · Geoapify',
        detail:
          'Spring Security JWT & RBAC endpoints, SOS rate limiter, escalation scheduler, async Ollama advisory analysis, and Geoapify nearby-resource lookup.',
      },
      {
        id: 'data',
        layer: '03 · PERSISTENCE',
        title: 'Incident & Resource Store',
        tech: 'MongoDB · Docker',
        detail:
          'MongoDB collections storing incident reports, AI advisory analysis, escalation history, notifications, and emergency resources.',
      },
    ],
  },
  'cryptocurrency-portfolio-tracker': {
    categoryLabel: 'Full-Stack Development | Financial Technology',
    domain: 'Full-Stack',
    features: [
      'Dashboard, holdings overview, exchange trade sync, watchlist & price alerts',
      'Cached CoinGecko proxy API to reduce rate limits on market & news feeds',
      'Firebase authentication plus JWT & bcryptjs backend session protection',
      'Resend email delivery integration for alert and verification flows',
      'PostgreSQL storage deployed on Render with responsive Vercel web client',
    ],
    architectureSummary: [
      { label: 'Frontend', value: 'HTML5 · CSS3 · JS (Vercel)' },
      { label: 'Backend', value: 'Node.js · Express (Render)' },
      { label: 'Database', value: 'PostgreSQL · Firebase Auth' },
    ],
    architectureNodes: [
      {
        id: 'client',
        layer: '01 · FRONTEND (VERCEL)',
        title: 'Multi-Page Web Dashboard',
        tech: 'HTML5 · CSS3 · JavaScript · Firebase Auth',
        detail:
          'Responsive pages for market stats, holdings allocation, watchlists, transaction history, price alerts, and crypto news.',
      },
      {
        id: 'api',
        layer: '02 · BACKEND API (RENDER)',
        title: 'REST & CoinGecko Proxy',
        tech: 'Node.js · Express.js · Resend · CoinGecko Proxy',
        detail:
          'Routes for portfolio holdings, exchange sync, market cache proxy, watchlist, price-alert checks, and Resend email alerts.',
      },
      {
        id: 'db',
        layer: '03 · DATABASE',
        title: 'Portfolio & Alert Store',
        tech: 'PostgreSQL',
        detail:
          'Relational tables storing user profiles, exchange holdings, transaction history, watchlists, and triggered alerts.',
      },
    ],
  },
  'usage-metering-billing-system': {
    categoryLabel: 'Backend Engineering | Usage Metering & Billing API',
    domain: 'Backend',
    features: [
      'Multi-tenant usage ingestion (/generate & /usage/record) with token-aware pricing',
      'Monthly Free/Pro request and token quota enforcement returning HTTP 429 on excess',
      'Idempotency-Key deduplication preventing double billing on retried requests',
      'Mock checkout & signed webhook processor with payment_webhook_events idempotency',
      'SQL migrations, PostgreSQL persistence, Docker Compose, and 7 automated Node tests',
    ],
    architectureSummary: [
      { label: 'Runtime', value: 'Node.js · Express 5' },
      { label: 'Reliability', value: 'Idempotency · Quota 429' },
      { label: 'Storage', value: 'PostgreSQL · Docker' },
    ],
    architectureNodes: [
      {
        id: 'ingest',
        layer: '01 · INGESTION & QUOTAS',
        title: 'Metering & Validation',
        tech: 'Express 5 · Idempotency-Key · Quota Check',
        detail:
          'Validates request payloads, enforces Free/Pro monthly request & token caps (HTTP 429), and deduplicates retried billing events.',
      },
      {
        id: 'engine',
        layer: '02 · BILLING & WEBHOOKS',
        title: 'Cost Engine & Subscriptions',
        tech: 'Node.js · Signed Mock Webhooks',
        detail:
          'Computes per-call and token-tiered costs (cached/input/output/reasoning) and processes subscription lifecycle webhooks idempotently.',
      },
      {
        id: 'store',
        layer: '03 · PERSISTENCE',
        title: 'SQL Migrated Postgres',
        tech: 'PostgreSQL · Docker Compose · node --test',
        detail:
          'Stores tenants, plans, subscriptions, usage_events, and payment_webhook_events with automated test verification.',
      },
    ],
  },
};

export function matchesExactSkill(techName: string, skillName: string): boolean {
  const normTech = techName.trim().toLowerCase();
  const normSkill = skillName.trim().toLowerCase();
  if (normTech === normSkill) return true;

  const aliases: string[][] = [
    ['java', 'java 21'],
    ['javascript'],
    ['typescript'],
    ['react', 'react.js'],
    ['node.js', 'express.js'],
    ['spring boot', 'spring boot 4'],
    ['postgresql'],
    ['mongodb'],
    ['docker'],
    ['aws', 'aws cloud'],
    ['kubernetes'],
    ['html5'],
    ['css3'],
    ['jwt'],
    ['rest apis'],
    ['stomp / websockets'],
    ['ollama'],
    ['geoapify'],
    ['leaflet'],
  ];

  const group = aliases.find((g) => g.includes(normSkill));
  return group ? group.includes(normTech) : false;
}

export function enrichProject(project: Project): EnrichedProject {
  const fallbackMatch = FALLBACK_PROJECTS.find((p) => p.slug === project.slug);
  const supplement = PROJECT_SUPPLEMENTS[project.slug];

  const mergedTechnologies = project.technologies?.length
    ? project.technologies
    : fallbackMatch?.technologies ?? [];

  return {
    ...project,
    description:
      project.description ??
      fallbackMatch?.description ??
      project.shortDescription,
    problem: project.problem ?? fallbackMatch?.problem ?? null,
    solution: project.solution ?? fallbackMatch?.solution ?? null,
    architecture:
      project.architecture ?? fallbackMatch?.architecture ?? null,
    githubUrl:
      supplement?.isPrivateRepo
        ? null
        : project.githubUrl ?? fallbackMatch?.githubUrl ?? null,
    demoUrl: project.demoUrl ?? fallbackMatch?.demoUrl ?? null,
    technologies: mergedTechnologies,
    categoryLabel:
      supplement?.categoryLabel ??
      (supplement?.domain === 'Backend'
        ? 'Backend Engineering | API Development'
        : 'Full-Stack Development'),
    domain: supplement?.domain ?? 'Full-Stack',
    isPrivateRepo: supplement?.isPrivateRepo,
    features: supplement?.features ?? [project.shortDescription],
    architectureSummary: supplement?.architectureSummary ?? [
      { label: 'Status', value: project.status },
      { label: 'Stack', value: `${mergedTechnologies.length} Technologies` },
    ],
    architectureNodes: supplement?.architectureNodes ?? [
      {
        id: 'core',
        layer: '01 · SYSTEM',
        title: project.title,
        tech: mergedTechnologies.map((t) => t.name).join(' · ') || 'Core System',
        detail: project.shortDescription,
      },
    ],
    migrationNote: supplement?.migrationNote,
  };
}
