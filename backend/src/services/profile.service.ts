import { db } from '../prisma/db.js';

export const getProfile = async () => {
  return db.orm.public.Profile.first();
};