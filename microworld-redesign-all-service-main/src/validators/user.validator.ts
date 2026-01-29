import Joi from "joi";
import { Gender } from "../utils/enum.utils";

export default class UserValidator {
    public static instance: UserValidator = new UserValidator();
    private constructor() {}
    public updateProfileSchema = Joi.object({
        name: Joi.string().min(2).max(50).trim().optional().messages({
            "string.base": `"name" should be a type of 'text'`,
            "string.min": `"name" should have a minimum length of {#limit}`,
            "string.max": `"name" should have a maximum length of {#limit}`,
        }),
        email: Joi.string().email().trim().optional().messages({
            "string.base": `"email" should be a type of 'text'`,
            "string.email": `"email" must be a valid email`,
        }),
        gender: Joi.string().trim().valid(Gender.MALE, Gender.FEMALE).optional().messages({
            "string.base": `"gender" should be a type of 'text'`,
        }),
        dateOfBirth: Joi.date().less("now").optional().messages({
            "date.base": `"dateOfBirth" should be a valid date`,
            "date.less": `"dateOfBirth" must be in the past`,
        }),
    });
}
