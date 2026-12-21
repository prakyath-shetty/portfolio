import { db } from '../prisma/db.js';

export const createContactMessage = async (data: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}) => {
  return db.orm.public.ContactMessage.create(data);
};