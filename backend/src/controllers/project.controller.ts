import type{ Request, Response, NextFunction } from 'express';
import {
  getProjects,
  getProjectBySlug,
} from '../services/project.service.js';

export const getProjectsController = async (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const projects = await getProjects();

    res.status(200).json({
      success: true,
      data: projects,
    });
  } catch (error) {
    next(error);
  }
};
export const getProjectBySlugController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const slug = Array.isArray(req.params.slug)
  ? req.params.slug[0]
  : req.params.slug;

if (!slug) {
  res.status(400).json({
    success: false,
    message: 'Project slug is required',
  });
  return;
}

    const project = await getProjectBySlug(slug);

    if (!project) {
      res.status(404).json({
        success: false,
        message: 'Project not found',
      });
      return;
    }

    res.status(200).json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
};