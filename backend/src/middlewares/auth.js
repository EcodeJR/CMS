import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { ApiError } from '../utils/ApiError.js';
import User from '../models/User.js';
import { ROLES } from '../constants.js';

export const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : null;
    if (!token) throw new ApiError(401, 'No token provided');
    
    try {
      // Verify the access token
      const payload = jwt.verify(token, env.jwt.accessSecret);
      const user = await User.findById(payload.sub).select('-password -refreshToken');
      if (!user) throw new ApiError(401, 'User not found');
      
      req.user = user;
      return next();
    } catch (err) {
      // If token is expired, check for refresh token
      if (err.name === 'TokenExpiredError') {
        // For API routes, we'll let the client handle token refresh
        if (req.path.startsWith('/api/')) {
          throw new ApiError(401, 'Token expired', { code: 'TOKEN_EXPIRED' });
        }
        // For other routes, redirect to login
        return res.redirect('/login?expired=1');
      }
      throw err; // Re-throw other errors
    }
  } catch (err) {
    next(err);
  }
};

export const requireRole = role => (req, _res, next) => {
  if (!req.user || req.user.role !== role) throw new ApiError(403, 'Forbidden');
  next();
};

export const signTokens = user => {
  const accessToken = jwt.sign({ sub: user._id, role: user.role }, env.jwt.accessSecret, { expiresIn: env.jwt.accessExpires });
  const refreshToken = jwt.sign({ sub: user._id }, env.jwt.refreshSecret, { expiresIn: env.jwt.refreshExpires });
  return { accessToken, refreshToken };
};

export const ROLES_CONST = ROLES;
