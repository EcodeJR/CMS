import cloudinary from '../config/cloudinary.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const uploadFile = asyncHandler(async (req, res) => {
  if (!req.file) throw new ApiError(400, 'No file provided');

  const upload = await cloudinary.uploader.upload_stream(
    { resource_type: 'auto', folder: 'scms' },
    (error, result) => {
      if (error) throw new ApiError(500, error.message);
      res.status(201).json(new ApiResponse('Uploaded', {
        url: result.secure_url,
        publicId: result.public_id,
        type: result.resource_type,
        size: req.file.size,
        name: req.file.originalname
      }));
    }
  );

  // pipe buffer to cloudinary stream
  upload.end(req.file.buffer);
});
