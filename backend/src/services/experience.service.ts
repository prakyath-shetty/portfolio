import { db } from '../prisma/db.js';

export const getExperiences = async () => {
  return db.orm.public.Experience
    .all();
};