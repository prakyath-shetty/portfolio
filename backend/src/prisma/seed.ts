import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import type { Contract } from './contract.d.ts';
import contractJson from './contract.json' with { type: 'json' };

const db = postgres<Contract>({
  contractJson,
  url: process.env['DATABASE_URL']!,
});

const main = async () => {
  const profile = await db.orm.public.Profile.first();

if (!profile) {
  throw new Error('Profile not found. Seed the profile first.');
}

  const projects = [
  {
    title: 'AERIS',
    slug: 'aeris',
    shortDescription: 'Disaster Management System',
    featured: true,
    sortOrder: 1,
  },
  {
    title: 'Cryptocurrency Portfolio Tracker',
    slug: 'cryptocurrency-portfolio-tracker',
    shortDescription: 'Cryptocurrency portfolio tracking application',
    featured: true,
    sortOrder: 2,
  },
  {
    title: 'Usage Metering & Billing System',
    slug: 'usage-metering-billing-system',
    shortDescription: 'Usage metering and billing system',
    featured: false,
    sortOrder: 3,
  },
  {
    title: 'VARUNA-AI',
    slug: 'varuna-ai',
    shortDescription: 'Monsoon Rainfall Forecasting',
    featured: true,
    sortOrder: 4,
  },
];

for (const project of projects) {
  const existingProject = await db.orm.public.Project
    .where({ slug: project.slug })
    .first();

  if (existingProject) {
    console.log(`Project already exists: ${project.slug}`);
    continue;
  }

  await db.orm.public.Project.create({
    ...project,
    profileId: profile.id,
  });
}

const existingExperience = await db.orm.public.Experience
  .where({
    company: 'FlyRankAI',
    role: 'Backend AI Engineering Intern',
  })
  .first();

if (!existingExperience) {
  await db.orm.public.Experience.create({
    company: 'FlyRankAI',
    role: 'Backend AI Engineering Intern',
    description:
      'Worked on backend development through five structured assignments and a capstone project, gaining hands-on experience in designing REST APIs, handling backend logic, and storing and managing application data using Supabase. The internship also covered core backend development concepts and practical implementation of backend systems.',
    startDate: '2026-06-01',
    endDate: null,
    isCurrent: true,
    sortOrder: 1,
    profileId: profile.id,
  });

  console.log('Experience seeded: FlyRankAI');
} else {
  console.log('Experience already exists: FlyRankAI');
}

const skills = [
  { name: 'JavaScript', category: 'Languages', sortOrder: 1 },
  { name: 'TypeScript', category: 'Languages', sortOrder: 2 },
  { name: 'Python', category: 'Languages', sortOrder: 3 },
  { name: 'Java', category: 'Languages', sortOrder: 4 },
  { name: 'C', category: 'Languages', sortOrder: 5 },
  { name: 'C++', category: 'Languages', sortOrder: 6 },
  { name: 'SQL', category: 'Languages', sortOrder: 7 },

  { name: 'React.js', category: 'Frontend', sortOrder: 8 },
  { name: 'Node.js', category: 'Backend', sortOrder: 9 },
  { name: 'Express.js', category: 'Backend', sortOrder: 10 },
  { name: 'REST APIs', category: 'Backend', sortOrder: 11 },

  { name: 'PostgreSQL', category: 'Databases', sortOrder: 12 },
  { name: 'MongoDB', category: 'Databases', sortOrder: 13 },
  { name: 'SQLite', category: 'Databases', sortOrder: 14 },
  { name: 'Supabase', category: 'Databases', sortOrder: 15 },

  { name: 'Ollama', category: 'AI', sortOrder: 16 },

  { name: 'Git', category: 'Tools', sortOrder: 17 },
  { name: 'GitHub', category: 'Tools', sortOrder: 18 },
  { name: 'Docker', category: 'Tools', sortOrder: 19 },
  { name: 'Postman', category: 'Tools', sortOrder: 20 },

  { name: 'HTML', category: 'Frontend', sortOrder: 21 },
  { name: 'CSS', category: 'Frontend', sortOrder: 22 },
];
for (const skill of skills) {
  const existingSkill = await db.orm.public.Skill
    .where({
      profileId: profile.id,
      name: skill.name,
    })
    .first();

  if (existingSkill) {
    continue;
  }

  await db.orm.public.Skill.create({
    ...skill,
    profileId: profile.id,
  });
}

console.log(`${skills.length} skills processed.`);

const education = [
  {
    institution: 'Dayananda Sagar College of Engineering',
    degree: 'B.E.',
    field: 'Information Science and Engineering',
    startDate: '2024-01-01',
    endDate: null,
    grade: null,
    description: 'Currently pursuing B.E. in Information Science and Engineering.',
    sortOrder: 1,
  },
  {
    institution: 'PUC',
    degree: 'Pre-University Course',
    field: null,
    startDate: '2022-01-01',
    endDate: '2024-01-01',
    grade: '568/600 (94.67%)',
    description: null,
    sortOrder: 2,
  },
  {
    institution: '10th',
    degree: 'Secondary School',
    field: null,
    startDate: null,
    endDate: '2022-01-01',
    grade: '96.48%',
    description: null,
    sortOrder: 3,
  },
];

for (const item of education) {
  const existingEducation = await db.orm.public.Education
    .where({
      institution: item.institution,
      degree: item.degree,
      profileId: profile.id,
    })
    .first();

  if (existingEducation) {
    continue;
  }

  await db.orm.public.Education.create({
    ...item,
    profileId: profile.id,
  });
}

const certificates = [
  {
    name: 'Backend AI Engineering Internship Program',
    issuer: 'FlyRank Corp.',
    issueDate: '2026-09-07',
    credentialUrl: 'https://internship.flyrank.ai/verify',
    description:
      'Certificate of Completion for the Backend AI Engineering Internship Program at FlyRank.ai.',
    sortOrder: 1,
  },
];

for (const certificate of certificates) {
  const existingCertificate = await db.orm.public.Certificate
    .where({
      name: certificate.name,
      issuer: certificate.issuer,
      profileId: profile.id,
    })
    .first();

  if (existingCertificate) {
    continue;
  }

  await db.orm.public.Certificate.create({
    ...certificate,
    profileId: profile.id,
  });
}

console.log(`${certificates.length} certificates processed.`);

console.log(`${education.length} education records processed.`);
console.log(`${projects.length} projects seeded.`);
  console.log('Profile seeded:', profile.name);
};

const technologies = [
  { slug: 'aeris', names: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'] },
  {
    slug: 'cryptocurrency-portfolio-tracker',
    names: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    slug: 'usage-metering-billing-system',
    names: ['Node.js', 'Express.js', 'PostgreSQL'],
  },
  {
    slug: 'varuna-ai',
    names: ['Python', 'AI/ML'],
  },
];

for (const project of technologies) {
  const existingProject = await db.orm.public.Project
    .where({ slug: project.slug })
    .first();

  if (!existingProject) {
    console.log(`Project not found: ${project.slug}`);
    continue;
  }

  for (const name of project.names) {
    const existingTechnology = await db.orm.public.ProjectTechnology
      .where({
        projectId: existingProject.id,
        name,
      })
      .first();

    if (existingTechnology) {
      continue;
    }

    await db.orm.public.ProjectTechnology.create({
      projectId: existingProject.id,
      name,
    });
  }
}
main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(() => db.close());