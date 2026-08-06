import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import enquiryRoutes from './routes/enquiryRoutes';
import userRoutes from './routes/userRoutes';
import { errorHandler } from './middlewares/errorHandler';
import { setupSwagger } from './utils/swagger';

const app: Express = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Root & Base API Info Routes
app.get(['/', '/api'], (_req: Request, res: Response) => {
  res.status(200).json({
    message: 'Welcome to CloudBlitz Enquiry System Backend API 🚀',
    status: 'ONLINE',
    documentation: '/api/docs',
    healthCheck: '/api/health',
    timestamp: new Date().toISOString(),
  });
});

// Health Check Route
app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    service: 'CloudBlitz Enquiry System Backend API',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/enquiries', enquiryRoutes);
app.use('/api/users', userRoutes);

// Swagger Documentation
setupSwagger(app);

// Global Error Handler
app.use(errorHandler);

export default app;
