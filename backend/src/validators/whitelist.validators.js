import Joi from 'joi';
export const whitelistSchema = Joi.object({
  email: Joi.string().email().required(),
  department: Joi.string().required(),
  note: Joi.string().allow('')
});
