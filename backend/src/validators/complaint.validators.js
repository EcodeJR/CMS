import Joi from 'joi';
export const createComplaintSchema = Joi.object({
  subject: Joi.string().min(3).required(),
  description: Joi.string().min(5).required(),
  department: Joi.string().required(),
  category: Joi.string().allow(''),
  priority: Joi.string().valid('Low', 'Medium', 'High').default('Low'),
  visibility: Joi.string().valid('public', 'private', 'anonymous').default('private'),
  attachments: Joi.array().items(Joi.object({
    url: Joi.string().uri().required(),
    name: Joi.string().required(),
    type: Joi.string().required(),
    size: Joi.number().required(),
    publicId: Joi.string().required()
  })).default([])
});
