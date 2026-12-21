import { db } from '../prisma/db.js';

export const getCertificates = async () => {
  return db.orm.public.Certificate.all();
};