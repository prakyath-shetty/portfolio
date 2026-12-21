import type { Request, Response, NextFunction } from 'express';
import { getEducation } from '../services/education.service.js';

export const getEducationController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const education = await getEducation();

    res.status(200).json({
      success: true,
      data: education,
    });
  } catch (error) {
    next(error);
  }
};