import { Router } from 'express';
import {
  getProjectsController,
  getProjectBySlugController,
} from '../controllers/project.controller.js';

const router = Router();

router.get('/', getProjectsController);
router.get('/:slug', getProjectBySlugController);

export default router;