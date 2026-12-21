import { Router } from 'express';
import { getEducationController } from '../controllers/education.controller.js';

const router = Router();

router.get('/', getEducationController);

export default router;