import { db } from '../prisma/db.js';

export const getEducation = async () => {
  return db.orm.public.Education.all();
};