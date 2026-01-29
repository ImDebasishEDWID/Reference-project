import Joi from "joi";

export default class ProductValidator {
    public static instance: ProductValidator = new ProductValidator();
    private constructor() {}

    public getProductList = Joi.object({
        category_id: Joi.string().trim().hex().length(24).optional().messages({
            "string.base": `"category_id" should be a type of 'text'`,
            "string.hex": `"category_id" must be a valid hexadecimal string`,
            "string.length": `"category_id" must be {#limit} characters long`,
        }),
        page: Joi.number().integer().min(1).optional().messages({
            "number.base": `"page" should be a type of 'number'`,
            "number.integer": `"page" must be an integer`,
            "number.min": `"page" must be at least {#limit}`,
        }),
        limit: Joi.number().integer().min(1).optional().messages({
            "number.base": `"limit" should be a type of 'number'`,
            "number.integer": `"limit" must be an integer`,
            "number.min": `"limit" must be at least {#limit}`,
        }),
        search: Joi.string().trim().optional().messages({
            "string.base": `"search" should be a type of 'text'`,
        }),
        sort_by: Joi.string().valid("price H2L", "price L2H", "popularity", "newest").optional().messages({
            "string.base": `"sort_by" should be a type of 'text'`,
            "any.only": `"sort_by" must be one of [price H2L, price L2H, popularity, newest]`,
        }),
    });
}
