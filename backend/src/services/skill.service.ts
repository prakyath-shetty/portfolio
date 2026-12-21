import { db } from '../prisma/db.js';

export const getSkills = async () => {
  return db.orm.public.Skill
    .all();
};