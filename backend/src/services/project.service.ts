import { db } from '../prisma/db.js';

export const getProjects = async () => {
  return db.orm.public.Project
    .include('technologies')
    .all();
};

export const getProjectBySlug = async (slug: string) => {
  return db.orm.public.Project
    .where({ slug })
    .include('technologies')
    .first();
};