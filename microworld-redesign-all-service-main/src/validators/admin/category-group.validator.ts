import Joi from "joi";

export default class CategoryGroupValidator {
    public static instance: CategoryGroupValidator = new CategoryGroupValidator();
    private constructor() {}

    public createCategoryGroupSchema = Joi.object({
        name: Joi.string().trim().min(3).max(100).required().messages({
            "string.base": `"name" should be a type of 'text'`,
            "string.empty": `"name" cannot be an empty field`,
            "string.min": `"name" should have a minimum length of {#limit}`,
            "string.max": `"name" should have a maximum length of {#limit}`,
            "any.required": `"name" is a required field`,
        }),
        description: Joi.string().trim().min(10).max(500).required().messages({
            "string.base": `"description" should be a type of 'text'`,
            "string.empty": `"description" cannot be an empty field`,
            "string.min": `"description" should have a minimum length of {#limit}`,
            "string.max": `"description" should have a maximum length of {#limit}`,
            "any.required": `"description" is a required field`,
        }),
        icon: Joi.string().uri().required().messages({
            "string.base": `"icon" should be a type of 'text'`,
            "string.uri": `"icon" must be a valid URI`,
            "any.required": `"icon" is a required field`,
        }),
        largeIcon: Joi.string().uri().required().messages({
            "string.base": `"largeIcon" should be a type of 'text'`,
            "string.uri": `"largeIcon" must be a valid URI`,
            "any.required": `"largeIcon" is a required field`,
        }),
        order: Joi.number().integer().min(0).required().messages({
            "number.base": `"order" should be a type of 'number'`,
            "number.integer": `"order" must be an integer`,
            "number.min": `"order" must be at least {#limit}`,
            "any.required": `"order" is a required field`,
        }),
    });

    public updateCategoryGroupSchema = Joi.object({
        name: Joi.string().trim().min(3).max(100).optional().messages({
            "string.base": `"name" should be a type of 'text'`,
            "string.empty": `"name" cannot be an empty field`,
            "string.min": `"name" should have a minimum length of {#limit}`,
            "string.max": `"name" should have a maximum length of {#limit}`,
        }),
        description: Joi.string().trim().min(10).max(500).optional().messages({
            "string.base": `"description" should be a type of 'text'`,
            "string.empty": `"description" cannot be an empty field`,
            "string.min": `"description" should have a minimum length of {#limit}`,
            "string.max": `"description" should have a maximum length of {#limit}`,
        }),
        icon: Joi.string().uri().optional().messages({
            "string.base": `"icon" should be a type of 'text'`,
            "string.uri": `"icon" must be a valid URI`,
        }),
        largeIcon: Joi.string().uri().optional().messages({
            "string.base": `"largeIcon" should be a type of 'text'`,
            "string.uri": `"largeIcon" must be a valid URI`,
        }),
        isActive: Joi.boolean().optional().messages({
            "boolean.base": `"isActive" should be a type of 'boolean'`,
        }),
        order: Joi.number().integer().min(0).optional().messages({
            "number.base": `"order" should be a type of 'number'`,
            "number.integer": `"order" must be an integer`,
            "number.min": `"order" must be at least {#limit}`,
        }),
    });

    public reorderCategoryGroupsSchema = Joi.object({
        categoryGroupIdsInOrder: Joi.array()
            .items(
                Joi.string().hex().length(24).required().messages({
                    "string.base": `"categoryId" should be a type of 'text'`,
                    "string.hex": `"categoryId" must be a valid hexadecimal string`,
                    "string.length": `"categoryId" must be {#limit} characters long`,
                    "any.required": `"categoryId" is a required field`,
                })
            )
            .required()
            .messages({
                "array.base": `"categoryIdsInOrder" should be a type of 'array'`,
                "any.required": `"categoryIdsInOrder" is a required field`,
            }),
    });
}
