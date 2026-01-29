import Joi from "joi";
import { Children } from "../../utils/enum.utils";

export default class TagValidator {
    public static instance: TagValidator = new TagValidator();
    private constructor() {}

    public createTagSchema = Joi.object({
        childrenType: Joi.string()
            .valid(...Object.values(Children))
            .required()
            .messages({
                "any.only": `"childrenType" must be one of [${Object.values(Children).join(", ")}]`,
                "any.required": `"childrenType" is a required field`,
            }),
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
    });

    public updateTagSchema = Joi.object({
        childrenType: Joi.string()
            .valid(...Object.values(Children))
            .optional()
            .messages({
                "any.only": `"childrenType" must be one of [${Object.values(Children).join(", ")}]`,
            }),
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
        isActive: Joi.boolean().optional().messages({
            "boolean.base": `"isActive" should be a type of 'boolean'`,
        }),
    });
}
