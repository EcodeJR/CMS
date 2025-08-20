import User from '../models/User.js';
import Whitelist from '../models/Whitelist.js';
import { ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signTokens } from '../middlewares/auth.js';
import { ROLES } from '../constants.js';
import { registerSchema, loginSchema } from '../validators/auth.validators.js';

export const register = asyncHandler(async (req, res) => {
  const { value, error } = registerSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  const { email, role, department } = value;

  const existing = await User.findOne({ email });
  if (existing) throw new ApiError(409, 'Email already in use');

  // Enforce whitelist if trying to register as admin
  if (role === ROLES.ADMIN) {
    const approved = await Whitelist.findOne({ email });
    if (!approved) throw new ApiError(401, 'User not authorized to register as admin');
    // Optional: lock the admin to the approved department
    value.department = approved.department; // override with whitelist’s department
  }

  const user = await User.create(value);
  const tokens = signTokens(user);
  res.status(201).json(new ApiResponse('Registered', {
    user: { id: user._id, email: user.email, role: user.role, department: user.department, fullName: user.fullName },
    ...tokens
  }));
});

// Get current user's profile
export const getCurrentUser = asyncHandler(async (req, res) => {
  // If we get here, the token is valid and user is authenticated
  res.json(new ApiResponse('User profile', { user: req.user }));
});

export const login = asyncHandler(async (req, res) => {
  const { value, error } = loginSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  const user = await User.findOne({ email: value.email });
  if (!user) throw new ApiError(401, 'Invalid credentials');

  const ok = await user.comparePassword(value.password);
  if (!ok) throw new ApiError(401, 'Invalid credentials');

  const tokens = signTokens(user);
  
  // Save refresh token to user document
  await user.setRefreshToken(tokens.refreshToken);
  
  // Set refresh token as HTTP-only cookie
  res.cookie('refreshToken', tokens.refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  res.json(new ApiResponse('Logged in', {
    user: { 
      id: user._id, 
      email: user.email, 
      role: user.role, 
      department: user.department, 
      fullName: user.fullName 
    },
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken
  }));
});

export const refreshToken = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) throw new ApiError(401, 'Refresh token is required');

  try {
    // Verify the refresh token
    const decoded = jwt.verify(refreshToken, env.jwt.refreshSecret);
    
    // Find the user and verify the refresh token matches
    const user = await User.findById(decoded.sub);
    if (!user || user.refreshToken !== refreshToken) {
      throw new Error('Invalid refresh token');
    }
    
    // Check if refresh token is expired
    if (user.refreshTokenExpires < new Date()) {
      await user.clearRefreshToken();
      throw new Error('Refresh token expired');
    }
    
    // Issue new tokens
    const tokens = signTokens(user);
    await user.setRefreshToken(tokens.refreshToken);
    
    // Set new refresh token as HTTP-only cookie
    res.cookie('refreshToken', tokens.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });
    
    res.json(new ApiResponse('Token refreshed', {
      accessToken: tokens.accessToken,
      refreshToken: tokens.refreshToken
    }));
    
  } catch (err) {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }
});

export const logout = asyncHandler(async (req, res) => {
  // Clear the refresh token from the user document
  if (req.user) {
    await User.findByIdAndUpdate(req.user._id, { 
      refreshToken: undefined,
      refreshTokenExpires: undefined 
    });
  }
  
  // Clear the refresh token cookie
  res.clearCookie('refreshToken');
  
  res.json(new ApiResponse('Logged out successfully'));
});