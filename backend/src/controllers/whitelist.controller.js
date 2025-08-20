import Whitelist from '../models/Whitelist.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { whitelistSchema } from '../validators/whitelist.validators.js';

export const addWhitelist = asyncHandler(async (req, res) => {
  const { value, error } = whitelistSchema.validate(req.body);
  if (error) throw new ApiError(400, error.details[0].message);

  const exists = await Whitelist.findOne({ email: value.email });
  if (exists) throw new ApiError(409, 'Email already whitelisted');

  const item = await Whitelist.create(value);
  res.status(201).json(new ApiResponse('Whitelisted', item));
});

export const listWhitelist = asyncHandler(async (_req, res) => {
  const items = await Whitelist.find().sort({ createdAt: -1 });
  res.json(new ApiResponse('Whitelist', items));
});

export const removeWhitelist = asyncHandler(async (req, res) => {
  await Whitelist.findByIdAndDelete(req.params.id);
  res.json(new ApiResponse('Removed'));
});