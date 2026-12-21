import { Router } from 'express';
import { getCertificatesController } from '../controllers/certificate.controller.js';

const router = Router();

router.get('/', getCertificatesController);

export default router;