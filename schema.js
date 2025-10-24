const Joi = require("joi");

module.exports.listingSchema = Joi.object({
    listing : Joi.object({
        title: Joi.string().required(),
        description: Joi.string().required(),
        location: Joi.string().required(),
        country: Joi.string().required(),
        price: Joi.number().required().min(0),
        category: Joi.string().required(),
        image: Joi.object({
            filename: Joi.string().allow("", null),   // filename can be empty if using default
            url: Joi.string().uri().allow("", null),  // allow empty → will fallback to default in Mongoose
        }).optional(),  // image itself is optional because default is handled by Mongoose
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required()
})