import type { Request, Response, NextFunction } from 'express';
import { getProfile } from '../services/profile.service.js';

export const getProfileController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const profile = await getProfile();

    if (!profile) {
      res.status(404).json({
        success: false,
        message: 'Profile not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: profile,
    });
  } catch (error) {
    next(error);
  }
};