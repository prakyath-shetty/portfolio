import type{ Request, Response, NextFunction } from 'express';
import { getCertificates } from '../services/certificate.service.js';

export const getCertificatesController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const certificates = await getCertificates();

    res.status(200).json({
      success: true,
      data: certificates,
    });
  } catch (error) {
    next(error);
  }
};