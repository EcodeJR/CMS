import Comment from '../models/Comment.js';
import Complaint from '../models/Complaint.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const addComment = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) throw new ApiError(404, 'Complaint not found');

  // RBAC: student can only comment on own complaint
  if (req.user.role !== 'admin' && complaint.studentId.toString() !== req.user._id.toString())
    throw new ApiError(403, 'Forbidden');

  const { body, attachments = [] } = req.body;
  if (!body || body.trim().length < 1) throw new ApiError(400, 'Body required');

  const comment = await Comment.create({
    complaintId: complaint._id,
    authorId: req.user._id,
    body,
    attachments
  });

  res.status(201).json(new ApiResponse('Comment added', comment));
});
