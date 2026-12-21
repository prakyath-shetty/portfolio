import type{ Request, Response, NextFunction } from 'express';
import { getSkills } from '../services/skill.service.js';

export const getSkillsController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const skills = await getSkills();

    res.status(200).json({
      success: true,
      data: skills,
    });
  } catch (error) {
    next(error);
  }
};