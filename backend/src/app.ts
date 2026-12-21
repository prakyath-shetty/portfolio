import { errorHandler } from './middlewares/error.middleware.js';
import contactRoutes from './routes/contact.routes.js';
import certificateRoutes from './routes/certificate.routes.js';import educationRoutes from './routes/education.routes.js';
import skillRoutes from './routes/skill.routes.js';import experienceRoutes from './routes/experience.routes.js';
import profileRoutes from './routes/profile.routes.js';
import projectRoutes from './routes/project.routes.js';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { db } from './prisma/db.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env['FRONTEND_URL'] || 'http://localhost:5173',
  }),
);
app.use(express.json());
app.use('/api/v1/profile', profileRoutes);
app.use('/api/v1/projects', projectRoutes);
app.use('/api/v1/experience', experienceRoutes);
app.use('/api/v1/skills', skillRoutes);
app.use('/api/v1/education', educationRoutes);
app.use('/api/v1/certificates', certificateRoutes);
app.use('/api/v1/contact', contactRoutes);
app.get('/api/v1/health', async (_req, res) => {
  try {
    await db.orm.public.Profile.first();

    res.status(200).json({
      success: true,
      message: 'Portfolio API is running',
      database: 'connected',
    });
  } catch (error) {
    console.error('Database health check failed:', error);

    res.status(503).json({
      success: false,
      message: 'Portfolio API is running',
      database: 'disconnected',
    });
  }
});

app.use(errorHandler);

export default app;