import type { Request, Response, NextFunction } from 'express';
import { createContactMessage } from '../services/contact.service.js';

export const createContactController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, email, subject, message } = req.body;

    const contactMessage = await createContactMessage({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: contactMessage,
    });
  } catch (error) {
    next(error);
  }
};