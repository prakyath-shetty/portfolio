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

/**
 * EDITABLE CONTACT & LINKS CONFIGURATION
 * Replace placeholder values below with your actual links and resume path when ready.
 */
export const EDITABLE_LINKS = {
  emailPlaceholder: 'your-email@example.com',
  githubUrl: 'https://github.com/prakyath-shetty', // Update if different
  linkedinUrl: '', // e.g. 'https://www.linkedin.com/in/your-handle'
  resumeUrl: '', // e.g. '/resume.pdf' placed in frontend/public/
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
  headline: 'Java Full-Stack Developer | Backend Engineering | DevOps Enthusiast',
  bio: 'An aspiring Java Full-Stack Developer focused on Backend Engineering, Cloud Computing and DevOps. I build practical software applications while continuously strengthening my skills in Java, Spring Boot, REST APIs, databases, Docker and cloud technologies.',
  location: 'Karnataka, India',
  email: EDITABLE_LINKS.emailPlaceholder,
  phone: null,
  githubUrl: EDITABLE_LINKS.githubUrl,
  linkedinUrl: EDITABLE_LINKS.linkedinUrl || null,
  resumeUrl: EDITABLE_LINKS.resumeUrl || null,
  profileImageUrl: null,
};

export const ABOUT_PARAGRAPHS: string[] = [
  'I am an Information Science and Engineering undergraduate at Dayananda Sagar College of Engineering, Bengaluru.',
  'I am passionate about software development, particularly Java Full-Stack Development, Backend Engineering and DevOps.',
  'My development journey started with programming and web technologies, where I gained experience building applications using JavaScript, React, Node.js and databases.',
  'I am now focusing on strengthening my Java and Spring Boot expertise while developing a deeper understanding of backend architecture, cloud infrastructure, containerization and automation.',
  'I believe in learning by building real-world projects and continuously improving my engineering skills.',
];

export const PROFESSIONAL_OBJECTIVE = [
  'I am an Information Science and Engineering undergraduate passionate about building scalable backend systems, full-stack web applications and reliable software infrastructure.',
  'My primary career direction is Java Full-Stack Development, Backend Engineering and DevOps.',
  'I enjoy developing practical applications, understanding how systems communicate and building software that is maintainable, secure and scalable.',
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
  notes: [
    'Completed an Apna College Docker course; able to independently build Docker images and run containers (Docker Compose at a basic level).',
    "Currently following Striver's A2Z DSA roadmap and practicing Data Structures & Algorithms using Java.",
  ],
};

export const CAREER_FOCUS_TRACKS: CareerFocusTrack[] = [
  {
    id: 'java-fullstack',
    title: 'Java Full-Stack Development',
    subtitle: 'Backend Core + Modern Frontend',
    summary:
      'Strengthening object-oriented engineering in Java 21 and Spring Boot paired with clean React.js and TypeScript interfaces.',
    groups: [
      {
        label: 'Java & Spring Ecosystem Focus',
        items: [
          'Java 21 & Core Java',
          'OOP & Collections Framework',
          'Exception Handling & Multithreading',
          'Spring Boot & Spring MVC',
          'Spring Data JPA & Hibernate',
          'Spring Security & JWT Auth',
          'REST API Development',
          'Microservices Architecture',
          'Maven, JUnit & Mockito',
        ],
      },
      {
        label: 'Frontend Stack',
        items: [
          'HTML5 & CSS3',
          'JavaScript & TypeScript',
          'React.js',
          'Responsive Web Design',
        ],
      },
    ],
  },
  {
    id: 'backend-engineering',
    title: 'Backend Engineering',
    subtitle: 'APIs, Data Integrity & System Design',
    summary:
      'Designing structured APIs, relational and NoSQL schemas, authentication flows, real-time messaging, and resilient error handling.',
    groups: [
      {
        label: 'Architecture & Security',
        items: [
          'RESTful API Design',
          'Backend Architecture',
          'Authentication & Authorization',
          'JWT & RBAC',
          'API Security & Error Handling',
          'Logging & Monitoring',
          'WebSockets & Real-Time Events',
          'Caching & System Design',
          'Microservices',
        ],
      },
      {
        label: 'Databases & Performance',
        items: [
          'Database Design',
          'PostgreSQL & SQL',
          'MongoDB (NoSQL)',
          'Query Optimization',
          'API Integration',
        ],
      },
    ],
  },
  {
    id: 'devops-cloud',
    title: 'DevOps & Cloud Engineering',
    subtitle: 'Containers, AWS & Automation Roadmap',
    summary:
      'Building practical foundations in containerization, Linux networking, AWS cloud infrastructure, CI/CD, and observability.',
    groups: [
      {
        label: 'Containers, Cloud & Orchestration',
        items: [
          'Docker (Images, Containers, Dockerfile, Compose, Hub)',
          'AWS (IAM, EC2, S3, VPC, RDS, ALB, Auto Scaling, Route 53, ECR, ECS, EKS, CloudWatch)',
          'Kubernetes (Pods, Deployments, Services, ConfigMaps, Secrets, Helm)',
        ],
      },
      {
        label: 'CI/CD, IaC, Monitoring & Linux',
        items: [
          'GitHub Actions & Jenkins',
          'Terraform & Ansible',
          'Prometheus & Grafana',
          'Linux, Bash, SSH, DNS, HTTP/HTTPS, TCP/IP',
          'Git Branching & Pull Requests',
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
    startDate: '',
    endDate: null,
    isCurrent: false,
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
      'Currently pursuing B.E. in Information Science and Engineering with focus on Java Full-Stack Development, Backend Engineering, Databases, and DevOps.',
    sortOrder: 1,
  },
  {
    id: 2,
    institution: 'Pre-University College (PUC)',
    degree: 'Pre-University Course (12th)',
    field: 'Science & Mathematics',
    startDate: null,
    endDate: null,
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
    endDate: null,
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
    issueDate: null,
    credentialUrl: null,
    certificateUrl: null,
    description:
      'Internship completion certificate focused on backend engineering and REST API development.',
    sortOrder: 1,
    status: 'Completed',
  },
  {
    id: 2,
    name: 'Database Management Systems',
    issuer: 'NPTEL · IIT Kharagpur',
    issueDate: null,
    credentialUrl: null,
    certificateUrl: null,
    description:
      'Coursework covering relational database modeling, normalization, SQL querying, transactions, and indexing.',
    sortOrder: 2,
    status: 'Completed',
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
      'AI-Powered Disaster Management and Emergency Response System',
    description:
      'An ongoing, evolving full-stack disaster management platform designed to connect citizens, emergency responders, and authorities through centralized emergency SOS reporting, incident tracking, and coordinated disaster response.',
    problem:
      'During emergencies, fragmented reporting delays rescue coordination, obscures nearby emergency resources, and makes real-time status tracking difficult across citizens and authorities.',
    solution:
      'Built a centralized emergency response platform with GPS-based SOS intake, JWT & role-based dashboards for citizens and authorities, STOMP/WebSocket updates, multilingual support (English, Kannada, Hindi), and AI-assisted incident analysis.',
    architecture:
      'React.js + TypeScript + Vite Frontend → Java 21 + Spring Boot 4 + Maven Backend (REST APIs & STOMP/WebSockets, JWT, Ollama, Leaflet) → MongoDB Persistence.',
    githubUrl: null,
    demoUrl: null,
    imageUrl: null,
    featured: true,
    status: 'ACTIVE · EVOLVING',
    sortOrder: 1,
    technologies: [
      { id: 1, projectId: 1, name: 'Java 21', category: 'Backend' },
      { id: 2, projectId: 1, name: 'Spring Boot 4', category: 'Backend' },
      { id: 3, projectId: 1, name: 'React.js', category: 'Frontend' },
      { id: 4, projectId: 1, name: 'TypeScript', category: 'Frontend' },
      { id: 5, projectId: 1, name: 'MongoDB', category: 'Databases' },
      { id: 6, projectId: 1, name: 'STOMP / WebSockets', category: 'Communication' },
      { id: 7, projectId: 1, name: 'JWT', category: 'Security' },
      { id: 8, projectId: 1, name: 'Leaflet', category: 'Maps' },
      { id: 9, projectId: 1, name: 'Ollama', category: 'AI' },
      { id: 10, projectId: 1, name: 'Docker', category: 'DevOps' },
    ],
  },
  {
    id: 2,
    title: 'Cryptocurrency Portfolio Tracker',
    slug: 'cryptocurrency-portfolio-tracker',
    shortDescription:
      'Full-stack cryptocurrency market and portfolio monitoring application',
    description:
      'A full-stack financial technology application designed to help users track cryptocurrency prices, monitor portfolio holdings, and stay updated with market information and crypto news.',
    problem:
      'Tracking cryptocurrency prices, holdings performance, and relevant market news across separate tools makes portfolio monitoring fragmented.',
    solution:
      'Built a React.js dark-themed dashboard backed by Node.js, Express.js, and PostgreSQL, integrating CoinGecko API data and REST endpoints for portfolio and market tracking.',
    architecture:
      'React.js Dark UI → Node.js & Express.js REST API + CoinGecko API Integration → PostgreSQL Persistence.',
    githubUrl: null,
    demoUrl: null,
    imageUrl: null,
    featured: false,
    status: 'COMPLETED',
    sortOrder: 2,
    technologies: [
      { id: 11, projectId: 2, name: 'JavaScript', category: 'Languages' },
      { id: 12, projectId: 2, name: 'React.js', category: 'Frontend' },
      { id: 13, projectId: 2, name: 'Node.js', category: 'Backend' },
      { id: 14, projectId: 2, name: 'Express.js', category: 'Backend' },
      { id: 15, projectId: 2, name: 'PostgreSQL', category: 'Databases' },
      { id: 16, projectId: 2, name: 'CoinGecko API', category: 'External API' },
      { id: 17, projectId: 2, name: 'REST APIs', category: 'Backend' },
    ],
  },
  {
    id: 3,
    title: 'Usage Metering and Billing System',
    slug: 'usage-metering-billing-system',
    shortDescription:
      'Backend usage tracking, webhook verification, and usage-based billing engine',
    description:
      'A backend-focused engineering application designed to track application usage events, enforce idempotent processing, verify webhook signatures with HMAC-SHA256, and support usage-based billing calculations.',
    problem:
      'Usage-based billing pipelines must handle repeated event deliveries, verify authentic webhooks, and calculate accurate consumption records without duplicate charges.',
    solution:
      'Implemented RESTful usage event ingestion and billing calculation services in Node.js and Express.js with PostgreSQL persistence, idempotency handling, HMAC-SHA256 webhook signature verification, and Docker support.',
    architecture:
      'Client / Webhook Producer → Node.js & Express.js API (HMAC-SHA256 Verification + Idempotency) → PostgreSQL Usage & Billing Store (Dockerized).',
    githubUrl: null,
    demoUrl: null,
    imageUrl: null,
    featured: false,
    status: 'COMPLETED',
    sortOrder: 3,
    technologies: [
      { id: 18, projectId: 3, name: 'Node.js', category: 'Backend' },
      { id: 19, projectId: 3, name: 'Express.js', category: 'Backend' },
      { id: 20, projectId: 3, name: 'PostgreSQL', category: 'Databases' },
      { id: 21, projectId: 3, name: 'Docker', category: 'DevOps' },
      { id: 22, projectId: 3, name: 'REST APIs', category: 'Backend' },
    ],
  },
];

interface ProjectSupplement {
  categoryLabel: string;
  domain: 'Full-Stack' | 'Backend';
  features: string[];
  architectureSummary: { label: string; value: string }[];
  architectureNodes: ArchitectureNode[];
  migrationNote?: string;
}

const PROJECT_SUPPLEMENTS: Record<string, ProjectSupplement> = {
  aeris: {
    categoryLabel: 'Full-Stack Development | Backend Engineering | Emergency Management',
    domain: 'Full-Stack',
    migrationNote:
      'Architecture Evolution: Originally built with Node.js and Express.js, the backend has been migrated to Java 21 and Spring Boot 4 (Maven) while retaining the React.js + TypeScript + Vite frontend. Ongoing full-stack project.',
    features: [
      'Citizen emergency SOS reporting with GPS-based location capture',
      'Incident tracking, status management & nearby emergency resource discovery',
      'JWT authentication and role-based access control (Citizen & Authority dashboards)',
      'Real-time incident notifications via REST APIs and STOMP/WebSockets',
      'AI-assisted incident analysis (Ollama) and Leaflet mapping',
      'Multilingual support for English, Kannada, and Hindi with MongoDB persistence',
    ],
    architectureSummary: [
      { label: 'Frontend', value: 'React · TS · Vite' },
      { label: 'Backend', value: 'Java 21 · Spring Boot 4' },
      { label: 'Database', value: 'MongoDB' },
    ],
    architectureNodes: [
      {
        id: 'frontend',
        layer: '01 · FRONTEND',
        title: 'Citizen & Authority UI',
        tech: 'React.js · TypeScript · Vite · Leaflet',
        detail:
          'Responsive multilingual interface (English, Kannada, Hindi) for SOS reporting, GPS capture, interactive maps, and authority incident dashboards.',
      },
      {
        id: 'backend',
        layer: '02 · SPRING BOOT API',
        title: 'Java 21 Service & WebSockets',
        tech: 'Java 21 · Spring Boot 4 · Maven · JWT · STOMP',
        detail:
          'Migrated from Node.js/Express to Java 21 & Spring Boot 4; handles JWT & RBAC security, incident workflows, STOMP/WebSocket notifications, and Ollama AI analysis.',
      },
      {
        id: 'data',
        layer: '03 · PERSISTENCE',
        title: 'Incident & Resource Store',
        tech: 'MongoDB · Docker',
        detail:
          'MongoDB document storage for emergency reports, geospatial coordinates, status logs, and nearby resource discovery.',
      },
    ],
  },
  'cryptocurrency-portfolio-tracker': {
    categoryLabel: 'Full-Stack Development | Financial Technology',
    domain: 'Full-Stack',
    features: [
      'Cryptocurrency market tracking powered by CoinGecko API',
      'Portfolio holdings monitoring and asset overview',
      'Cryptocurrency news integration and market information',
      'REST API backend backed by PostgreSQL',
      'Modern dark-themed user interface',
    ],
    architectureSummary: [
      { label: 'Frontend', value: 'React.js · JS' },
      { label: 'Backend', value: 'Node.js · Express.js' },
      { label: 'Database', value: 'PostgreSQL' },
    ],
    architectureNodes: [
      {
        id: 'client',
        layer: '01 · FRONTEND',
        title: 'Market & Portfolio UI',
        tech: 'React.js · JavaScript',
        detail:
          'Dark-themed interface presenting real-time cryptocurrency prices, portfolio monitoring views, and integrated crypto news.',
      },
      {
        id: 'api',
        layer: '02 · BACKEND API',
        title: 'REST & CoinGecko Service',
        tech: 'Node.js · Express.js · CoinGecko API',
        detail:
          'REST endpoints coordinating portfolio records and external CoinGecko market & news feeds.',
      },
      {
        id: 'db',
        layer: '03 · DATABASE',
        title: 'Portfolio Ledger',
        tech: 'PostgreSQL',
        detail:
          'Relational storage for tracked assets and user portfolio entries.',
      },
    ],
  },
  'usage-metering-billing-system': {
    categoryLabel: 'Backend Engineering | API Development',
    domain: 'Backend',
    features: [
      'Usage event tracking and API development',
      'Usage-based billing calculations',
      'Idempotency safeguards against duplicate event ingestion',
      'Webhook handling with HMAC-SHA256 signature verification',
      'PostgreSQL relational storage and Docker containerization',
    ],
    architectureSummary: [
      { label: 'Runtime', value: 'Node.js · Express.js' },
      { label: 'Security', value: 'HMAC-SHA256 · Idempotent' },
      { label: 'Storage', value: 'PostgreSQL · Docker' },
    ],
    architectureNodes: [
      {
        id: 'ingest',
        layer: '01 · INGESTION & WEBHOOKS',
        title: 'Verified Event Gateway',
        tech: 'Express.js · HMAC-SHA256',
        detail:
          'Validates incoming usage events and verifies webhook authenticity using HMAC-SHA256 signatures.',
      },
      {
        id: 'engine',
        layer: '02 · METERING ENGINE',
        title: 'Idempotent Billing Logic',
        tech: 'Node.js · REST APIs',
        detail:
          'Prevents duplicate event billing via idempotency keys and computes usage-based billing totals.',
      },
      {
        id: 'store',
        layer: '03 · PERSISTENCE',
        title: 'Containerized Ledger',
        tech: 'PostgreSQL · Docker',
        detail:
          'Stores metered events and billing calculations inside a PostgreSQL database with Docker support.',
      },
    ],
  },
};

export function enrichProject(project: Project): EnrichedProject {
  const fallbackMatch = FALLBACK_PROJECTS.find((p) => p.slug === project.slug);
  const supplement = PROJECT_SUPPLEMENTS[project.slug];

  // For AERIS, always reflect the current Java 21 + Spring Boot 4 + MongoDB architecture
  // even if an older database seed still stores Node.js/PostgreSQL.
  const useFallbackAeris = project.slug === 'aeris' && fallbackMatch;

  const mergedTechnologies = useFallbackAeris
    ? fallbackMatch.technologies
    : project.technologies?.length
      ? project.technologies
      : fallbackMatch?.technologies ?? [];

  const mergedDescription = useFallbackAeris
    ? fallbackMatch.description
    : project.description ?? fallbackMatch?.description ?? project.shortDescription;

  return {
    ...project,
    shortDescription: useFallbackAeris
      ? fallbackMatch.shortDescription
      : project.shortDescription,
    description: mergedDescription,
    problem: project.problem ?? fallbackMatch?.problem ?? null,
    solution: project.solution ?? fallbackMatch?.solution ?? null,
    architecture: useFallbackAeris
      ? fallbackMatch.architecture
      : project.architecture ?? fallbackMatch?.architecture ?? null,
    status: useFallbackAeris ? fallbackMatch.status : project.status,
    technologies: mergedTechnologies,
    categoryLabel:
      supplement?.categoryLabel ??
      (supplement?.domain === 'Backend'
        ? 'Backend Engineering | API Development'
        : 'Full-Stack Development'),
    domain: supplement?.domain ?? 'Full-Stack',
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
