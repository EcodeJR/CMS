import { Router } from 'express';
import { upload } from '../middlewares/upload.js';
import { auth } from '../middlewares/auth.js';
import { uploadFile } from '../controllers/upload.controller.js';

const router = Router();
router.post('/', auth, upload.single('file'), uploadFile);
export default router;
