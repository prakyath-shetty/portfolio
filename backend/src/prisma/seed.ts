import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { Pool } from 'pg';
import type { Contract } from './contract.d.ts';
import contractJson from './contract.json' with { type: 'json' };

const dbUrl = process.env['DATABASE_URL'];
if (!dbUrl) {
  throw new Error('DATABASE_URL is required to run database seed.');
}

const db = postgres<Contract>({
  contractJson,
  url: dbUrl,
});

const pool = new Pool({ connectionString: dbUrl });

const main = async () => {
  let profile = await db.orm.public.Profile.first();

  if (!profile) {
    profile = await db.orm.public.Profile.create({
      name: 'G. Prakyath S. Shetty',
      headline: 'Full-Stack Developer | Backend & DevOps Enthusiast',
      bio: 'Information Science & Engineering undergraduate at DSCE, Bengaluru (Class of 2028) building REST APIs, multi-tenant billing backends, and real-time incident platforms using Java, Spring Boot, Node.js, and PostgreSQL.',
      location: 'Karnataka, India',
      email: 'gprakyathsshetty@gmail.com',
      phone: null,
      githubUrl: 'https://github.com/prakyath-shetty',
      linkedinUrl: 'https://www.linkedin.com/in/g-prakyath-s-shetty-ab4519395',
      resumeUrl: null,
      profileImageUrl: null,
    });
    console.log('Profile created:', profile.name);
  } else {
    await pool.query(
      `UPDATE "Profile"
       SET name = $1,
           headline = $2,
           bio = $3,
           location = $4,
           email = $5,
           "githubUrl" = $6,
           "linkedinUrl" = $7
       WHERE id = $8`,
      [
        'G. Prakyath S. Shetty',
        'Full-Stack Developer | Backend & DevOps Enthusiast',
        'Information Science & Engineering undergraduate at DSCE, Bengaluru (Class of 2028) building REST APIs, multi-tenant billing backends, and real-time incident platforms using Java, Spring Boot, Node.js, and PostgreSQL.',
        'Karnataka, India',
        'gprakyathsshetty@gmail.com',
        'https://github.com/prakyath-shetty',
        'https://www.linkedin.com/in/g-prakyath-s-shetty-ab4519395',
        profile.id,
      ],
    );
    console.log('Profile verified/updated:', profile.name);
  }

  // Remove deprecated VARUNA-AI project record if present
  await pool.query(
    `DELETE FROM "ProjectTechnology"
     WHERE "projectId" IN (SELECT id FROM "Project" WHERE slug = 'varuna-ai')`,
  );
  await pool.query(`DELETE FROM "Project" WHERE slug = 'varuna-ai'`);

  const projects = [
    {
      title: 'AERIS',
      slug: 'aeris',
      shortDescription:
        'AI-Assisted Emergency Response and Incident Support System',
      description:
        'Disaster management and emergency response platform enabling citizens to submit GPS-pinned SOS reports and helping authorities coordinate incident triage, resource discovery, and status tracking. Migrated from Node.js/Express to Java 21 and Spring Boot 4 backed by MongoDB.',
      architecture:
        'React 19 + TypeScript + Vite (Leaflet, STOMP/SockJS) -> Java 21 + Spring Boot 4 + Spring Security (JWT, Ollama, Geoapify) -> MongoDB',
      githubUrl: 'https://github.com/prakyath-shetty/AERIS-Disaster-Management-System',
      demoUrl: null,
      featured: true,
      status: 'ACTIVE' as const,
      sortOrder: 1,
    },
    {
      title: 'Cryptocurrency Portfolio Tracker',
      slug: 'cryptocurrency-portfolio-tracker',
      shortDescription:
        'CryptoTrack — Unified crypto holdings, live markets, alerts & exchange history platform',
      description:
        'Full-stack cryptocurrency portfolio platform combining holdings monitoring, exchange trade sync, watchlists, price alerts, and market news via a cached CoinGecko backend proxy and PostgreSQL on Render with a multi-page web client on Vercel.',
      architecture:
        'HTML5 / CSS3 / JavaScript (Vercel) + Firebase Auth -> Node.js & Express API (Render, CoinGecko Proxy, Resend) -> PostgreSQL',
      githubUrl: 'https://github.com/prakyath-shetty/crypto-zip-fresh',
      demoUrl: 'https://crypto-zip-fresh-chi.vercel.app',
      featured: false,
      status: 'COMPLETED' as const,
      sortOrder: 2,
    },
    {
      title: 'Usage Metering and Billing System',
      slug: 'usage-metering-billing-system',
      shortDescription:
        'Multi-tenant API usage metering, quota enforcement & usage-based billing backend',
      description:
        'Multi-tenant backend API built with Node.js, Express 5, and PostgreSQL for recording API/token usage events, enforcing monthly plan quotas (HTTP 429), handling Idempotency-Key retries, and processing signed mock payment webhooks.',
      architecture:
        'Tenant Clients -> Node.js & Express 5 API (Idempotency-Key + Quota Enforcement + Mock Webhooks) -> PostgreSQL (Dockerized)',
      githubUrl:
        'https://github.com/prakyath-shetty/flyrank-capstone-metering-billing',
      demoUrl: null,
      featured: false,
      status: 'COMPLETED' as const,
      sortOrder: 3,
    },
  ];

  for (const project of projects) {
    const existingProject = await db.orm.public.Project.where({
      slug: project.slug,
    }).first();

    if (existingProject) {
      await pool.query(
        `UPDATE "Project"
         SET title = $1,
             "shortDescription" = $2,
             description = $3,
             architecture = $4,
             "githubUrl" = $5,
             "demoUrl" = $6,
             featured = $7,
             status = $8::"ProjectStatus",
             "sortOrder" = $9
         WHERE id = $10`,
        [
          project.title,
          project.shortDescription,
          project.description,
          project.architecture,
          project.githubUrl,
          project.demoUrl,
          project.featured,
          project.status,
          project.sortOrder,
          existingProject.id,
        ],
      );
      console.log(`Project updated: ${project.slug}`);
      continue;
    }

    await db.orm.public.Project.create({
      ...project,
      profileId: profile.id,
    });
    console.log(`Project created: ${project.slug}`);
  }

  const projectTechnologies: { slug: string; names: string[] }[] = [
    {
      slug: 'aeris',
      names: [
        'Java 21',
        'Spring Boot 4',
        'React',
        'TypeScript',
        'MongoDB',
        'JWT',
        'STOMP / WebSockets',
        'Ollama',
        'Geoapify',
        'Leaflet',
        'Docker',
      ],
    },
    {
      slug: 'cryptocurrency-portfolio-tracker',
      names: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Firebase Auth',
        'CoinGecko Proxy',
        'Resend',
      ],
    },
    {
      slug: 'usage-metering-billing-system',
      names: ['Node.js', 'Express.js', 'PostgreSQL', 'Docker', 'REST APIs'],
    },
  ];

  for (const entry of projectTechnologies) {
    const existingProject = await db.orm.public.Project.where({
      slug: entry.slug,
    }).first();
    if (!existingProject) continue;

    // Replace project technology tags to keep them aligned with current architecture
    await pool.query(
      `DELETE FROM "ProjectTechnology" WHERE "projectId" = $1`,
      [existingProject.id],
    );

    for (const name of entry.names) {
      await db.orm.public.ProjectTechnology.create({
        projectId: existingProject.id,
        name,
      });
    }
  }

  const existingExperience = await db.orm.public.Experience.where({
    company: 'FlyRankAI',
    role: 'Backend AI Engineering Intern',
  }).first();

  if (!existingExperience) {
    await db.orm.public.Experience.create({
      company: 'FlyRankAI',
      role: 'Backend AI Engineering Intern',
      description:
        'Gained hands-on backend engineering and REST API development experience, focusing on backend application logic, API design, and structured data management.',
      startDate: '2026-06-01',
      endDate: '2026-09-07',
      isCurrent: false,
      sortOrder: 1,
      profileId: profile.id,
    });
    console.log('Experience seeded: FlyRankAI');
  } else {
    await pool.query(
      `UPDATE "Experience"
       SET "startDate" = $1,
           "endDate" = $2,
           "isCurrent" = $3
       WHERE id = $4`,
      ['2026-06-01', '2026-09-07', false, existingExperience.id],
    );
  }

  const skills = [
    { name: 'JavaScript', category: 'Comfortable', sortOrder: 1 },
    { name: 'TypeScript', category: 'Comfortable', sortOrder: 2 },
    { name: 'Python', category: 'Comfortable', sortOrder: 3 },
    { name: 'C', category: 'Comfortable', sortOrder: 4 },
    { name: 'C++', category: 'Comfortable', sortOrder: 5 },
    { name: 'SQL', category: 'Comfortable', sortOrder: 6 },
    { name: 'React.js', category: 'Comfortable', sortOrder: 7 },
    { name: 'Node.js', category: 'Comfortable', sortOrder: 8 },
    { name: 'Express.js', category: 'Comfortable', sortOrder: 9 },
    { name: 'PostgreSQL', category: 'Comfortable', sortOrder: 10 },
    { name: 'MongoDB', category: 'Comfortable', sortOrder: 11 },
    { name: 'Docker', category: 'Comfortable', sortOrder: 12 },
    { name: 'Java', category: 'Learning', sortOrder: 13 },
    { name: 'Spring Boot', category: 'Learning', sortOrder: 14 },
    { name: 'AWS Cloud', category: 'Learning', sortOrder: 15 },
    { name: 'Kubernetes', category: 'Planned', sortOrder: 16 },
  ];

  for (const skill of skills) {
    const existingSkill = await db.orm.public.Skill.where({
      profileId: profile.id,
      name: skill.name,
    }).first();
    if (existingSkill) continue;

    await db.orm.public.Skill.create({
      ...skill,
      profileId: profile.id,
    });
  }

  const education = [
    {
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

  for (const item of education) {
    const existingEducation = await db.orm.public.Education.where({
      institution: item.institution,
      degree: item.degree,
      profileId: profile.id,
    }).first();
    if (existingEducation) continue;

    await db.orm.public.Education.create({
      ...item,
      profileId: profile.id,
    });
  }

  const certificates = [
    {
      name: 'Backend AI Engineering Internship Certificate',
      issuer: 'FlyRankAI',
      issueDate: '2026-09-07',
      credentialUrl: 'https://internship.flyrank.ai/verify',
      description:
        'Certificate of Completion for the Backend AI Engineering Internship Program (ID: FR-D11-3BCCE-3F287 · Issued Sep 7, 2026).',
      sortOrder: 1,
    },
    {
      name: 'Database Management System',
      issuer: 'NPTEL · IIT Kharagpur',
      issueDate: '2026-09-01',
      credentialUrl: null,
      description:
        'Elite certification with a consolidated score of 60% (Online Assignments: 23.13/25, Proctored Exam: 36/75 · 8-week course, Jul–Sep 2026).',
      sortOrder: 2,
    },
  ];

  for (const certificate of certificates) {
    const existingCert = await db.orm.public.Certificate.where({
      name: certificate.name,
      issuer: certificate.issuer,
      profileId: profile.id,
    }).first();
    if (existingCert) {
      await pool.query(
        `UPDATE "Certificate"
         SET "issueDate" = $1,
             "credentialUrl" = $2,
             description = $3
         WHERE id = $4`,
        [
          certificate.issueDate,
          certificate.credentialUrl,
          certificate.description,
          existingCert.id,
        ],
      );
      continue;
    }

    await db.orm.public.Certificate.create({
      ...certificate,
      profileId: profile.id,
    });
  }

  console.log('Seed completed cleanly.');
};

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
    await db.close();
  });
