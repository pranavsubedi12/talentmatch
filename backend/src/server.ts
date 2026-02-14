// Load environment variables before other imports
import dotenv from 'dotenv';
import path from 'path';

// had issues with .env not loading, so being explicit here
const envPath = path.resolve(process.cwd(), '.env');
console.log('Loading .env from:', envPath);
const result = dotenv.config({ path: envPath });
if (result.error) {
  console.error('Error loading .env:', result.error);
} else {
  console.log('✓ Environment variables loaded');
}

import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth';
import candidatesRoutes from './routes/candidates-mongo';
import applicationsRoutes from './routes/applications';
import { connectDB } from './config/database';

const app: Express = express();
const PORT = process.env.PORT || 3001;

// TODO: add connection retry logic
connectDB().catch(err => {
  console.error('MongoDB connection failed:', err);
  process.exit(1);
});

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// simple request logging
app.use((req: Request, res: Response, next: any) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/candidates', candidatesRoutes);
app.use('/api/applications', applicationsRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

// catch-all error handler
app.use((err: any, req: Request, res: Response, next: any) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\nServer running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Frontend: ${process.env.FRONTEND_URL || 'http://localhost:3000'}\n`);
});

export default app;
