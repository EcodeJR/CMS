import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema(
  {
    complaintId: { type: mongoose.Schema.Types.ObjectId, ref: 'Complaint', required: true },
    actorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, required: true },
    meta: { type: Object, default: {} }
  },
  { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
export default Event;
