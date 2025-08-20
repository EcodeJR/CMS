import mongoose from 'mongoose';

/**
 * Whitelisted admin emails (optionally restricted by department)
 * Only users whose email is in this collection can register with role=admin
 */
const whitelistSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    department: { type: String, required: true }, // admin’s department
    note: { type: String }
  },
  { timestamps: true }
);

const Whitelist = mongoose.model('Whitelist', whitelistSchema);
export default Whitelist;
