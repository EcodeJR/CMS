import mongoose from 'mongoose';
import { PRIORITIES, STATUSES } from '../constants.js';

const attachmentSchema = new mongoose.Schema(
  { url: String, name: String, type: String, size: Number, publicId: String },
  { _id: false }
);

const complaintSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { type: String, required: true },
    description: { type: String, required: true },
    department: { type: String, required: true },
    category: { type: String },
    priority: { type: String, enum: Object.values(PRIORITIES), default: PRIORITIES.LOW },
    visibility: { type: String, enum: ['public', 'private', 'anonymous'], default: 'private' },
    status: { type: String, enum: Object.values(STATUSES), default: STATUSES.PENDING },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    attachments: [attachmentSchema]
  },
  { timestamps: true }
);

complaintSchema.index({ status: 1, department: 1, priority: 1, createdAt: -1 });

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;