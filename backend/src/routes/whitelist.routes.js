import { Router } from 'express';
import { auth, requireRole } from '../middlewares/auth.js';
import { addWhitelist, listWhitelist, removeWhitelist } from '../controllers/whitelist.controller.js';

const router = Router();
router.use(auth, requireRole('admin'));

router.post('/', addWhitelist);
router.get('/', listWhitelist);
router.delete('/:id', removeWhitelist);

export default router;
