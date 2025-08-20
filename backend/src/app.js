import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import routes from './routes/index.js';
import { notFound, errorHandler } from './middlewares/error.js';
import publicRoutes from './routes/public.routes.js';

const app = express();
app.use(helmet());
app.use(cors({ origin: env.clientOrigin, credentials: true }));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morgan('dev'));

app.get('/', (_req, res) => res.json({ status: 'ok' }));

// Public routes (no authentication required)
app.use('/api/public', publicRoutes);

// Protected API routes (authentication required)
app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

export default app;
