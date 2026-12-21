import { Router } from 'express';
import { createContactController } from '../controllers/contact.controller.js';
import { validate } from '../middlewares/validation.middleware.js';
import { contactSchema } from '../validators/contact.validator.js';
import { contactRateLimiter } from '../middlewares/rateLimit.middleware.js';

const router = Router();

router.post(
  '/',
  contactRateLimiter,
  validate(contactSchema),
  createContactController,
);

export default router;