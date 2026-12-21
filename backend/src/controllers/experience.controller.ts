import type{ Request, Response, NextFunction } from 'express';
import { getExperiences } from '../services/experience.service.js';

export const getExperiencesController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const experiences = await getExperiences();

    res.status(200).json({
      success: true,
      data: experiences,
    });
  } catch (error) {
    next(error);
  }
};