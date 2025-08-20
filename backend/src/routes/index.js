import { Router } from 'express';
import authRoutes from './auth.routes.js';
import complaintRoutes from './complaint.routes.js';
import uploadRoutes from './upload.routes.js';
import whitelistRoutes from './whitelist.routes.js';

const router = Router();
router.use('/auth', authRoutes);
router.use('/complaints', complaintRoutes);
router.use('/uploads', uploadRoutes);
router.use('/whitelist', whitelistRoutes);

export default router;
