import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { ensureTables } from './db/index';
import moduleRoutes from './controllers/moduleController';
import submoduleRoutes from './controllers/submoduleController';
import noteRoutes from './controllers/noteController';
import authRoutes from './routes/authRoutes';
import verifyToken from './middleware/authMiddleware';

dotenv.config();

export const app = express();
app.use(cors());
app.use(express.json());

// Mount API routes
// Protected API: apply basic JWT protection to /api routes
app.use('/api', verifyToken, moduleRoutes);
app.use('/api', verifyToken, submoduleRoutes);
app.use('/api', verifyToken, noteRoutes);
// Public auth routes
app.use('/auth', authRoutes);

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

const bootstrap = async () => {
  await ensureTables();
  // Could run a seed here if needed
  app.listen(PORT, () => {
    console.log(`Backend API listening on http://localhost:${PORT}`);
  });
};

// Start server only in non-test environments
if (process.env.NODE_ENV !== 'test') {
  bootstrap().catch((err) => {
    console.error('Failed to start backend', err);
    process.exit(1);
  });
}

export default app;
