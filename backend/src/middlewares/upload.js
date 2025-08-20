import multer from 'multer';
const storage = multer.memoryStorage(); // keep in memory; upload buffer to Cloudinary
export const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB
