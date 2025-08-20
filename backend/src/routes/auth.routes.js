import { Router } from 'express';
import { register, login, refreshToken, logout, getCurrentUser } from '../controllers/auth.controller.js';
import { auth } from '../middlewares/auth.js';

const router = Router();

// Public routes
router.post('/register', register);
router.post('/login', login);
router.post('/refresh-token', refreshToken);

// Protected routes (require authentication)
router.use(auth); // All routes below this will require authentication
router.get('/me', getCurrentUser);
router.post('/logout', logout);

export default router;
