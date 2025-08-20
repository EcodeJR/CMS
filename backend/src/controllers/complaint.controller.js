import Complaint from '../models/Complaint.js';
import Comment from '../models/Comment.js';
import Event from '../models/Event.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { createComplaintSchema } from '../validators/complaint.validators.js';
import { STATUSES } from '../constants.js';


export const createComplaint = asyncHandler(async (req, res) => {
  const { value, error } = createComplaintSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  const complaint = await Complaint.create({ ...value, studentId: req.user._id });
  await Event.create({ complaintId: complaint._id, actorId: req.user._id, type: 'Created' });
  res.status(201).json(new ApiResponse('Complaint created', complaint));
});

export const listComplaints = asyncHandler(async (req, res) => {
  const { page = 1, limit = 10, status, department, priority, q, visibility } = req.query;
  const filter = {};
  
  // If user is not admin, they can only see their own complaints or public complaints
  if (req.user.role === 'public') {
    // Public users can only see public complaints
    filter.visibility = 'public';
  } else if (req.user.role !== 'admin') {
    // Non-admin logged-in users can see their own or public complaints
    filter.$or = [
      { studentId: req.user._id },
      { visibility: 'public' }
    ];
  }
  
  // Apply filters
  if (status) filter.status = status;
  if (department) filter.department = department;
  if (priority) filter.priority = priority;
  if (visibility) filter.visibility = visibility;
  if (q) {
    filter.$or = [
      { subject: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } }
    ];
  }

  const docs = await Complaint.find(filter)
    .populate('studentId', 'fullName email') // Populate student info
    .sort({ createdAt: -1 })
    .skip((+page - 1) * +limit)
    .limit(+limit);

  const total = await Complaint.countDocuments(filter);
  res.json(new ApiResponse('Complaints', { items: docs, total, page: +page, limit: +limit }));
});

export const getComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id)
    .populate('studentId', 'fullName email department role'); // show student basic info

  if (!complaint) throw new ApiError(404, 'Complaint not found');

  // RBAC: Non-admin users can only view their own complaints or public complaints
  const isOwner = complaint.studentId._id.toString() === req.user._id.toString();
  const isPublicComplaint = complaint.visibility === 'public';
  
  if (req.user.role !== 'admin' && !isOwner && !isPublicComplaint) {
    throw new ApiError(403, 'You do not have permission to view this complaint');
  }

  // Fetch all comments for this complaint (with author details)
  const comments = await Comment.find({ complaintId: complaint._id })
    .populate('authorId', 'fullName email role department')
    .sort({ createdAt: 1 }); // oldest → newest

  res.json(new ApiResponse('Complaint with comments', {
    complaint,
    comments
  }));
});

export const updateStatusOrAssign = asyncHandler(async (req, res) => {
  // admin only, validated by route middleware
  const { status, assignedTo } = req.body;
  const c = await Complaint.findById(req.params.id);
  if (!c) throw new ApiError(404, 'Not found');

  if (status && !Object.values(STATUSES).includes(status)) throw new ApiError(400, 'Invalid status');

  if (status) c.status = status;
  if (assignedTo) c.assignedTo = assignedTo;
  await c.save();

  await Event.create({
    complaintId: c._id, actorId: req.user._id,
    type: status ? 'StatusChanged' : 'Assigned',
    meta: { status, assignedTo }
  });

  res.json(new ApiResponse('Updated', c));
});