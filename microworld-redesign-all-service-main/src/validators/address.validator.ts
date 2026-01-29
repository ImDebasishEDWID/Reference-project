import Joi from "joi";
import { AddressCategory } from "../utils/enum.utils";

export default class AddressValidator {
    public static instance: AddressValidator = new AddressValidator();
    private constructor() {}
    public addAddress = Joi.object({
        addressType: Joi.string()
            .valid(...Object.values(AddressCategory))
            .required()
            .trim()
            .messages({
                "any.required": `"addressType" is a required field`,
                "string.base": `"addressType" should be a type of 'text'`,
                "any.only": `"addressType" must be one of ${Object.values(AddressCategory).join(", ")}`,
            }),
        fullName: Joi.string().min(2).trim().max(100).required().messages({
            "any.required": `"fullName" is a required field`,
            "string.base": `"fullName" should be a type of 'text'`,
            "string.min": `"fullName" should have a minimum length of {#limit}`,
            "string.max": `"fullName" should have a maximum length of {#limit}`,
        }),
        mobile: Joi.string()
            .trim()
            .pattern(/^[6-9]\d{9}$/)
            .required()
            .messages({
                "any.required": `"mobile" is a required field`,
                "string.base": `"mobile" should be a type of 'text'`,
                "string.pattern.base": `"mobile" must be a valid 10-digit Indian mobile number`,
            }),
        completeAddress: Joi.string().min(10).max(200).trim().required().messages({
            "any.required": `"completeAddress" is a required field`,
            "string.base": `"completeAddress" should be a type of 'text'`,
            "string.min": `"completeAddress" should have a minimum length of {#limit}`,
            "string.max": `"completeAddress" should have a maximum length of {#limit}`,
        }),
        city: Joi.string().min(2).max(50).trim().required().messages({
            "any.required": `"city" is a required field`,
            "string.base": `"city" should be a type of 'text'`,
            "string.min": `"city" should have a minimum length of {#limit}`,
            "string.max": `"city" should have a maximum length of {#limit}`,
        }),
        state: Joi.string().min(2).trim().max(50).required().messages({
            "any.required": `"state" is a required field`,
            "string.base": `"state" should be a type of 'text'`,
            "string.min": `"state" should have a minimum length of {#limit}`,
            "string.max": `"state" should have a maximum length of {#limit}`,
        }),
        pinCode: Joi.string()
            .trim()
            .pattern(/^[1-9][0-9]{5}$/)
            .required()
            .messages({
                "any.required": `"pinCode" is a required field`,
                "string.base": `"pinCode" should be a type of 'text'`,
                "string.pattern.base": `"pinCode" must be a valid 6-digit Indian pin code`,
            }),
        isDefault: Joi.boolean().optional().messages({
            "boolean.base": `"isDefault" should be a type of 'boolean'`,
        }),
    });

    public updateAddress = Joi.object({
        addressType: Joi.string()
            .valid(...Object.values(AddressCategory))
            .optional()
            .trim()
            .messages({
                "string.base": `"addressType" should be a type of 'text'`,
                "any.only": `"addressType" must be one of ${Object.values(AddressCategory).join(", ")}`,
            }),
        fullName: Joi.string().min(2).trim().max(100).optional().messages({
            "string.base": `"fullName" should be a type of 'text'`,
            "string.min": `"fullName" should have a minimum length of {#limit}`,
            "string.max": `"fullName" should have a maximum length of {#limit}`,
        }),
        mobile: Joi.string()
            .pattern(/^[6-9]\d{9}$/)
            .optional()
            .trim()
            .messages({
                "string.base": `"mobile" should be a type of 'text'`,
                "string.pattern.base": `"mobile" must be a valid 10-digit Indian mobile number`,
            }),
        completeAddress: Joi.string().min(10).trim().max(200).optional().messages({
            "string.base": `"completeAddress" should be a type of 'text'`,
            "string.min": `"completeAddress" should have a minimum length of {#limit}`,
            "string.max": `"completeAddress" should have a maximum length of {#limit}`,
        }),
        city: Joi.string().min(2).trim().max(50).optional().messages({
            "string.base": `"city" should be a type of 'text'`,
            "string.min": `"city" should have a minimum length of {#limit}`,
            "string.max": `"city" should have a maximum length of {#limit}`,
        }),
        state: Joi.string().min(2).trim().max(50).optional().messages({
            "string.base": `"state" should be a type of 'text'`,
            "string.min": `"state" should have a minimum length of {#limit}`,
            "string.max": `"state" should have a maximum length of {#limit}`,
        }),
        pinCode: Joi.string()
            .pattern(/^[1-9][0-9]{5}$/)
            .optional()
            .trim()
            .messages({
                "string.base": `"pinCode" should be a type of 'text'`,
                "string.pattern.base": `"pinCode" must be a valid 6-digit Indian pin code`,
            }),

        isDefault: Joi.boolean().optional().messages({
            "boolean.base": `"isDefault" should be a type of 'boolean'`,
        }),
    });

    public paginationSchema = Joi.object({
        page: Joi.number().integer().min(1).optional().messages({
            "number.base": `"page" should be a type of 'number'`,
            "number.integer": `"page" should be an integer`,
            "number.min": `"page" should be at least {#limit}`,
        }),
        limit: Joi.number().integer().min(1).max(100).optional().messages({
            "number.base": `"limit" should be a type of 'number'`,
            "number.integer": `"limit" should be an integer`,
            "number.min": `"limit" should be at least {#limit}`,
            "number.max": `"limit" should be at most {#limit}`,
        }),
    }).unknown(true);
}
