import Joi from "joi";

export default class VariantValidator {
    public static instance: VariantValidator = new VariantValidator();
    private constructor() {}

    public createVariantSchema = Joi.object({
        attribute: Joi.string().trim().min(1).max(100).required().messages({
            "string.base": `"attribute" should be a type of 'text'`,
            "string.empty": `"attribute" cannot be an empty field`,
            "string.min": `"attribute" should have a minimum length of {#limit}`,
            "string.max": `"attribute" should have a maximum length of {#limit}`,
            "any.required": `"attribute" is a required field`,
        }),
        values: Joi.array()
            .items(
                Joi.string().trim().min(1).max(100).messages({
                    "string.base": `"values" items should be a type of 'text'`,
                    "string.empty": `"values" items cannot be an empty field`,
                    "string.min": `"values" items should have a minimum length of {#limit}`,
                    "string.max": `"values" items should have a maximum length of {#limit}`,
                })
            )
            .min(1)
            .required()
            .messages({
                "array.base": `"values" should be an array`,
                "array.min": `"values" should have at least {#limit} items`,
                "any.required": `"values" is a required field`,
            }),
    });

    public updateVariantSchema = Joi.object({
        attribute: Joi.string().trim().min(1).max(100).optional().messages({
            "string.base": `"attribute" should be a type of 'text'`,
            "string.empty": `"attribute" cannot be an empty field`,
            "string.min": `"attribute" should have a minimum length of {#limit}`,
            "string.max": `"attribute" should have a maximum length of {#limit}`,
        }),
        values: Joi.array()
            .items(
                Joi.string().trim().min(1).max(100).messages({
                    "string.base": `"values" items should be a type of 'text'`,
                    "string.empty": `"values" items cannot be an empty field`,
                    "string.min": `"values" items should have a minimum length of {#limit}`,
                    "string.max": `"values" items should have a maximum length of {#limit}`,
                })
            )
            .min(1)
            .optional()
            .messages({
                "array.base": `"values" should be an array`,
                "array.min": `"values" should have at least {#limit} items`,
            }),
    });
}
