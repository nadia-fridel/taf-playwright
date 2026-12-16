import Joi from 'joi';

export const authResponseSchema = Joi.object({
    token: Joi.string().required(),
});
