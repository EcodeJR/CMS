import { Router } from 'express';
import { auth, requireRole } from '../middlewares/auth.js';
import { addComment } from '../controllers/comment.controller.js';
import { createComplaint, listComplaints, getComplaint, updateStatusOrAssign } from '../controllers/complaint.controller.js';

const router = Router();

router.use(auth);

router.post('/', createComplaint);
router.get('/', listComplaints);
router.get('/:id', getComplaint);

// admin-only actions
router.patch('/:id', requireRole('admin'), updateStatusOrAssign);

// comments (both roles with RBAC inside controller)
router.post('/:id/comments', addComment);

export default router;
