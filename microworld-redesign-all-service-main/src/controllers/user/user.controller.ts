import { Request, Response } from "express";
import UserDb from "../../db/mongo/user.mongo";
import { ResponseType } from "../../types/response.type";
import { UserType } from "../../types/user.type";
import { HeadersKeys, HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import UserValidator from "../../validators/user.validator";

export default class UserController {
    public static instance: UserController = new UserController();
    private constructor() {}

    public async getProfile(req: Request, res: Response): Promise<Response> {
        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const user: UserType | null = await UserDb.findById(userId)
            .select({
                loginType: 1,
                mobile: 1,
                wallet: 1,
                username: 1,
                email: 1,
                gender: 1,
                dateOfBirth: 1,
            })
            .lean();
        if (!user) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "User not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "User profile fetched successfully",
            data: user,
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async updateProfile(req: Request, res: Response): Promise<Response> {
        const { error } = UserValidator.instance.updateProfileSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const updateData: Partial<UserType> = {};
        if (req.body.name) {
            updateData.username = req.body.name;
        }
        if (req.body.email) {
            const isExist = await UserDb.findOne({ email: req.body.email, _id: { $ne: userId } }).lean();
            if (isExist) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Email already in use",
                };
                return res.status(HttpStatusCode.CONFLICT).json(responseData);
            }
            updateData.email = req.body.email;
        }
        if (req.body.dateOfBirth) {
            updateData.dateOfBirth = req.body.dateOfBirth;
        }
        if (req.body.gender) {
            updateData.gender = req.body.gender;
        }

        const resp = await UserDb.updateOne({ _id: userId }, { $set: updateData });
        if (resp.modifiedCount === 0) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "No changes made to the profile",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        }
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "User profile updated successfully",
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }
}
