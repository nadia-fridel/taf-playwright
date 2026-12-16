import Joi from 'joi';

const dateSchema = Joi.string()
    .pattern(/^\d{4}-\d{2}-\d{2}$/)
    .required();

export const bookingSchema = Joi.object({
    firstname: Joi.string().required(),
    lastname: Joi.string().required(),
    totalprice: Joi.number().required(),
    depositpaid: Joi.boolean().required(),

    bookingdates: Joi.object({
        checkin: dateSchema,
        checkout: dateSchema,
    }).required(),

    additionalneeds: Joi.string().allow('').required(),
});

export const createBookingResponseSchema = Joi.object({
    bookingid: Joi.number().integer().positive().required(),
    booking: bookingSchema.required(),
});

export const bookingIdsSchema = Joi.array().items(
    Joi.object({
        bookingid: Joi.number().integer().positive().required(),
    })
);
