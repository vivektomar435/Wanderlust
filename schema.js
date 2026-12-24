const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    Listing:Joi.object({
        title:Joi.string().min(3).required(),
        description:Joi.string().allow("" , null),
        location:Joi.string().min(3).required(),
        price:Joi.number().integer().min(0).required(),
       country:Joi.string().min(3).required(),
        image:Joi.object({
            url:Joi.string().uri().allow("" , null),
        }),
    }).required(),
});

module.exports.reviewSchema = Joi.object({
    review : Joi.object({
    rating:Joi.number().min(1).max(5).required(),
    comment:Joi.string().required()
    }).required(),
});