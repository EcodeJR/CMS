import Joi from 'joi';
import { ROLES } from '../constants.js';

export const registerSchema = Joi.object({
  fullName: Joi.string().min(3).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().allow(''),
  department: Joi.string().min(2).required(),
  matricNo: Joi.string().allow(''), // optional for students
  password: Joi.string().min(6).required(),
  role: Joi.string().valid(ROLES.STUDENT, ROLES.ADMIN).default(ROLES.STUDENT)
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});
