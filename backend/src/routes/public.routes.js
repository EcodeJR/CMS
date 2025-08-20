import { Router } from 'express';
import { listComplaints, getComplaint } from '../controllers/complaint.controller.js';

const router = Router();

// Public routes (no authentication required)
router.get('/complaints', (req, res, next) => {
  // Set a default user with minimal permissions for public access
  req.user = { _id: 'public', role: 'public' };
  next();
}, listComplaints);

router.get('/complaints/:id', (req, res, next) => {
  // Set a default user with minimal permissions for public access
  req.user = { _id: 'public', role: 'public' };
  next();
}, getComplaint);

export default router;
