import Joi from "joi";
import { Currency, DeliveryOptions, DimensionUnit, WeightUnit } from "../../utils/enum.utils";

export default class ProductValidator {
    public static instance: ProductValidator = new ProductValidator();
    private constructor() {}

    public createSchema = Joi.object({
        categoryIds: Joi.array().items(Joi.string().hex().length(24).trim().required()).min(1).required().messages({
            "array.base": "Category IDs must be an array",
            "array.min": "At least one category ID is required",
            "any.required": "Category IDs are required",
        }),
        searchKeywords: Joi.array().items(Joi.string().trim()).messages({
            "array.base": "Search keywords must be an array of strings",
        }),
        tags: Joi.array().items(Joi.string().hex().length(24).trim()).messages({
            "array.base": "Tags must be an array of strings",
        }),
        descriptions: Joi.object({
            title: Joi.string().trim().required().messages({
                "string.base": "Title must be a string",
                "any.required": "Title is required",
            }),
            description: Joi.string().trim().required().messages({
                "string.base": "Description must be a string",
                "any.required": "Description is required",
            }),
            shortDescription: Joi.string().trim().required().messages({
                "string.base": "Short description must be a string",
                "any.required": "Short description is required",
            }),
            highlights: Joi.array().items(Joi.string().trim()).messages({
                "array.base": "Highlights must be an array of strings",
            }),
            specifications: Joi.object().pattern(Joi.string(), Joi.string().trim()).messages({
                "object.base": "Specifications must be an object with string key-value pairs",
            }),
            bulletPoints: Joi.array().items(Joi.string().trim()).messages({
                "array.base": "Bullet points must be an array of strings",
            }),
            metaTitle: Joi.string().trim().messages({
                "string.base": "Meta title must be a string",
            }),
            metaDescription: Joi.string().trim().messages({
                "string.base": "Meta description must be a string",
            }),
            metaKeywords: Joi.array().items(Joi.string().trim()).messages({
                "array.base": "Meta keywords must be an array of strings",
            }),
        })
            .required()
            .messages({
                "any.required": "Descriptions are required",
            }),
        pricingAndOffers: Joi.object({
            price: Joi.number().positive().required().messages({
                "number.base": "Price must be a number",
                "number.positive": "Price must be a positive number",
                "any.required": "Price is required",
            }),
            currency: Joi.string()
                .valid(...Object.values(Currency))
                .trim()
                .required()
                .messages({
                    "string.base": "Currency must be a string",
                    "any.required": "Currency is required",
                    "any.only": `Currency must be one of ${Object.values(Currency).join(", ")}`,
                }),
            mrp: Joi.number().positive().required().messages({
                "number.base": "MRP must be a number",
                "number.positive": "MRP must be a positive number",
                "any.required": "MRP is required",
            }),
            taxIncluded: Joi.boolean().required().messages({
                "boolean.base": "Tax included must be a boolean",
                "any.required": "Tax included is required",
            }),
            taxPercentage: Joi.number().min(0).max(100).required().messages({
                "number.base": "Tax percentage must be a number",
                "number.min": "Tax percentage cannot be less than 0",
                "number.max": "Tax percentage cannot be more than 100",
                "any.required": "Tax percentage is required",
            }),
            taxAmount: Joi.number().min(0).required().messages({
                "number.base": "Tax amount must be a number",
                "number.min": "Tax amount cannot be negative",
                "any.required": "Tax amount is required",
            }),
            finalPrice: Joi.number().positive().required().messages({
                "number.base": "Final price must be a number",
                "number.positive": "Final price must be a positive number",
                "any.required": "Final price is required",
            }),
        })
            .required()
            .messages({
                "any.required": "Pricing and offers are required",
            }),
        imagesAndMedia: Joi.object({
            thumbnailImage: Joi.string().trim().required().messages({
                "string.base": "Thumbnail image must be a string",
                "any.required": "Thumbnail image is required",
            }),
            images: Joi.array()
                .items(
                    Joi.object({
                        url: Joi.string().trim().required().messages({
                            "string.base": "Image URL must be a string",
                            "any.required": "Image URL is required",
                        }),
                        altText: Joi.string().trim().required().messages({
                            "string.base": "Alt text must be a string",
                            "any.required": "Alt text is required",
                        }),
                        isPrimary: Joi.boolean().required().messages({
                            "boolean.base": "Is primary must be a boolean",
                            "any.required": "Is primary is required",
                        }),
                        order: Joi.number().min(0).required().messages({
                            "number.base": "Order must be a number",
                            "number.min": "Order cannot be negative",
                            "any.required": "Order is required",
                        }),
                    })
                )
                .messages({
                    "array.base": "Images must be an array of image objects",
                }),
            videos: Joi.array()
                .items(
                    Joi.object({
                        url: Joi.string().trim().required().messages({
                            "string.base": "Video URL must be a string",
                            "any.required": "Video URL is required",
                        }),
                        thumbnail: Joi.string().trim().required().messages({
                            "string.base": "Video thumbnail must be a string",
                            "any.required": "Video thumbnail is required",
                        }),
                        duration: Joi.number().min(0).required().messages({
                            "number.base": "Video duration must be a number",
                            "number.min": "Video duration cannot be negative",
                            "any.required": "Video duration is required",
                        }),
                        title: Joi.string().trim().required().messages({
                            "string.base": "Video title must be a string",
                            "any.required": "Video title is required",
                        }),
                        order: Joi.number().min(0).required().messages({
                            "number.base": "Video order must be a number",
                            "number.min": "Video order cannot be negative",
                            "any.required": "Video order is required",
                        }),
                    })
                )
                .messages({
                    "array.base": "Videos must be an array of video objects",
                }),
        })
            .required()
            .messages({
                "any.required": "Images and media are required",
            }),
        inventory: Joi.object({
            stockQuantity: Joi.number().min(0).required().messages({
                "number.base": "Stock quantity must be a number",
                "number.min": "Stock quantity cannot be negative",
                "any.required": "Stock quantity is required",
            }),
            lowStockThreshold: Joi.number().min(0).required().messages({
                "number.base": "Low stock threshold must be a number",
                "number.min": "Low stock threshold cannot be negative",
                "any.required": "Low stock threshold is required",
            }),
            inStock: Joi.boolean().required().messages({
                "boolean.base": "In stock must be a boolean",
                "any.required": "In stock is required",
            }),
            minOrderQuantity: Joi.number().min(1).required().messages({
                "number.base": "Minimum order quantity must be a number",
                "number.min": "Minimum order quantity must be at least 1",
                "any.required": "Minimum order quantity is required",
            }),
            maxOrderQuantity: Joi.number().min(1).required().messages({
                "number.base": "Maximum order quantity must be a number",
                "number.min": "Maximum order quantity must be at least 1",
                "any.required": "Maximum order quantity is required",
            }),
        })
            .required()
            .messages({
                "any.required": "Inventory details are required",
            }),
        hasVariants: Joi.boolean().required().messages({
            "boolean.base": "Has variants must be a boolean",
            "any.required": "Has variants is required",
        }),
        variants: Joi.object({
            variantAttributes: Joi.array().items(Joi.string().trim()).required().messages({
                "array.base": "Variant attributes must be an array of strings",
                "any.required": "Variant attributes are required",
            }),
            defaultVariantId: Joi.string().trim().required().messages({
                "string.base": "Default variant ID must be a string",
                "any.required": "Default variant ID is required",
            }),
            variantOptions: Joi.array()
                .items(
                    Joi.object({
                        variantId: Joi.string().trim().required().messages({
                            "string.base": "Variant ID must be a string",
                            "any.required": "Variant ID is required",
                        }),
                        price: Joi.number().positive().required().messages({
                            "number.base": "Variant price must be a number",
                            "number.positive": "Variant price must be a positive number",
                            "any.required": "Variant price is required",
                        }),
                        stockQuantity: Joi.number().min(0).required().messages({
                            "number.base": "Variant stock quantity must be a number",
                            "number.min": "Variant stock quantity cannot be negative",
                            "any.required": "Variant stock quantity is required",
                        }),
                        images: Joi.array().items(Joi.string().trim()).messages({
                            "array.base": "Variant images must be an array of strings",
                        }),
                        attributes: Joi.object()
                            .pattern(
                                Joi.string(),
                                Joi.alternatives().try(Joi.string().trim(), Joi.number(), Joi.boolean(), Joi.array().items(Joi.string().trim()), Joi.object()).messages({
                                    "alternatives.types": "Category specific values must be string, number, boolean, array of strings, or object",
                                })
                            )
                            .required()
                            .messages({
                                "object.base": "Variant values must be an object",
                                "any.required": "Variant values are required",
                            }),
                    })
                )
                .min(1)
                .required()
                .messages({
                    "array.base": "Variant options must be an array of variant option objects",
                    "array.min": "At least one variant option is required",
                    "any.required": "Variant options are required",
                }),
        }).messages({
            "object.base": "Variants must be an object",
        }),
        shippingAndLogistics: Joi.object({
            weight: Joi.number().positive().required().messages({
                "number.base": "Weight must be a number",
                "number.positive": "Weight must be a positive number",
                "any.required": "Weight is required",
            }),
            weightUnit: Joi.string()
                .trim()
                .valid(...Object.values(WeightUnit))
                .required()
                .messages({
                    "string.base": "Weight unit must be a string",
                    "any.required": "Weight unit is required",
                    "any.only": `Weight unit must be one of ${Object.values(WeightUnit).join(", ")}`,
                }),
            dimensions: Joi.object({
                length: Joi.number().positive().required().messages({
                    "number.base": "Length must be a number",
                    "number.positive": "Length must be a positive number",
                    "any.required": "Length is required",
                }),
                width: Joi.number().positive().required().messages({
                    "number.base": "Width must be a number",
                    "number.positive": "Width must be a positive number",
                    "any.required": "Width is required",
                }),
                height: Joi.number().positive().required().messages({
                    "number.base": "Height must be a number",
                    "number.positive": "Height must be a positive number",
                    "any.required": "Height is required",
                }),
                unit: Joi.string()
                    .trim()
                    .valid(...Object.values(DimensionUnit))
                    .required()
                    .messages({
                        "string.base": "Dimension unit must be a string",
                        "any.required": "Dimension unit is required",
                        "any.only": `Dimension unit must be one of ${Object.values(DimensionUnit).join(", ")}`,
                    }),
            })
                .required()
                .messages({
                    "any.required": "Dimensions are required",
                }),
            packageWeight: Joi.number().positive().messages({
                "number.base": "Package weight must be a number",
                "number.positive": "Package weight must be a positive number",
            }),
            volumetricWeight: Joi.number().positive().messages({
                "number.base": "Volumetric weight must be a number",
                "number.positive": "Volumetric weight must be a positive number",
            }),
            deliveryOptions: Joi.array()
                .items(
                    Joi.string()
                        .valid(...Object.values(DeliveryOptions))
                        .trim()
                        .messages({
                            "string.base": "Delivery option must be a string",
                            "any.only": `Delivery option must be one of ${Object.values(DeliveryOptions).join(", ")}`,
                        })
                )
                .required()
                .messages({
                    "array.base": "Delivery options must be an array of strings",
                    "any.required": "Delivery options are required",
                }),
            codAvailable: Joi.boolean().required().messages({
                "boolean.base": "COD available must be a boolean",
                "any.required": "COD available is required",
            }),
            shipsFrom: Joi.string().trim().required().messages({
                "string.base": "Ships from must be a string",
                "any.required": "Ships from is required",
            }),
        }).messages({
            "object.base": "Shipping and logistics must be an object",
        }),
        categorySpecific: Joi.object()
            .pattern(
                Joi.string(),
                Joi.object()
                    .pattern(
                        Joi.string(),
                        Joi.alternatives().try(Joi.string().trim(), Joi.number(), Joi.boolean(), Joi.array().items(Joi.string().trim()), Joi.object()).messages({
                            "alternatives.types": "Category specific values must be string, number, boolean, array of strings, or object",
                        })
                    )
                    .messages({
                        "object.base": "Category specific attributes must be an object",
                    })
            )
            .messages({
                "object.base": "Category specific must be an object",
            }),
    });
}
