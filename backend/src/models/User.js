import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'; // added import statement for jwt
import { ROLES } from '../constants.js';
import { env } from '../config/env.js'; // assuming env is defined in a separate file

const userSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    phone: { type: String },
    department: { type: String, required: true },
    matricNo: { type: String }, // for students
    role: { type: String, enum: Object.values(ROLES), default: ROLES.STUDENT },
    password: { type: String, required: true },
    avatarUrl: { type: String },
    refreshToken: { type: String, select: false },
    refreshTokenExpires: { type: Date, select: false }
  },
  { timestamps: true }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

// Method to verify refresh token
userSchema.methods.verifyRefreshToken = function (token) {
  try {
    const decoded = jwt.verify(token, env.jwt.refreshSecret);
    return decoded.sub === this._id.toString();
  } catch (err) {
    return false;
  }
};

// Method to set refresh token
userSchema.methods.setRefreshToken = async function (token) {
  this.refreshToken = token;
  const decoded = jwt.decode(token);
  if (decoded?.exp) {
    this.refreshTokenExpires = new Date(decoded.exp * 1000);
  }
  return this.save();
};

// Method to clear refresh token
userSchema.methods.clearRefreshToken = function () {
  this.refreshToken = undefined;
  this.refreshTokenExpires = undefined;
  return this.save();
};

const User = mongoose.model('User', userSchema);
export default User;