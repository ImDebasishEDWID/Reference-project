import { Request, Response } from "express";
import Jwt from "jsonwebtoken";
import AuthValidator from "../../validators/auth.validator";
import { ResponseType } from "../../types/response.type";
import { Gender, HeadersKeys, HttpStatusCode, OtpContext, ResponseStatus } from "../../utils/enum.utils";
import EnvData from "../../data/env.data";
import UserDb from "../../db/mongo/user.mongo";
import { UserType } from "../../types/user.type";
import { Device, Login } from "../../utils/enum.utils";
import ConstData from "../../data/const.data";
import RedisClient from "../../db/redis/client.redis";
import RedisKeys from "../../db/redis/keys.redis";
import { JwtPayload } from "../../types/jwt.type";
import UUIDModule from "../../modules/uuid.modules";
import OTPService from "../../service/otp.service";

export default class AuthController {
    public static instance: AuthController = new AuthController();
    private constructor() {}

    public login(req: Request, res: Response): void | Response {
        const { error } = AuthValidator.instance.loginSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };

            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const { type } = req.body;
        switch (type) {
            case Login.GUEST:
                this.guestLogin(req, res);
                break;
            default: {
                this.mobileLogin(req, res);
            }
        }
        return;
    }

    public async otpSend(req: Request, res: Response): Promise<Response> {
        const { error } = AuthValidator.instance.otpSendSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };

            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const { mobileNumber, context } = req.body;
        const otpId: boolean | string = await OTPService.instance.sendOTP({
            countryCode: "+91",
            mobileNumber: mobileNumber,
            context: context,
        });
        if (!otpId) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to send OTP",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "OTP sent successfully",
            data: otpId.toString(),
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    private async guestLogin(req: Request, res: Response): Promise<Response> {
        let deviceType: Device = Device.UNKNOWN;
        try {
            const appPlatform = req.headers[HeadersKeys.xAppPlatform] as string;
            deviceType = appPlatform as Device;
        } catch (error) {
            console.log("Error parsing device type:", error);
            deviceType = Device.UNKNOWN;
        }
        const newUser: UserType = {
            username: "You",
            loginType: Login.GUEST,
            password: UUIDModule.instance.generateUUID(),
            profilePicture: ConstData.DEFAULT_PROFILE_PICTURE,
            wallet: 0,
            deviceType: deviceType,
            deviceId: req.body.deviceId || null,
            isBanned: false,
            isDeleted: false,
            gender: Gender.UNKNOWN,
        };
        try {
            const userData = await UserDb.create(newUser);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Guest login successful",
                data: {
                    password: userData.password,
                    userId: userData._id,
                },
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error instanceof Error ? error.message : "Failed to create guest user",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    private async mobileLogin(req: Request, res: Response): Promise<Response> {
        const { mobileNumber, otpId, otp } = req.body;
        const isOtpValid = await OTPService.instance.verifyOTP({
            otpId: otpId,
            mobileNumber: mobileNumber,
            otp: otp,
            context: OtpContext.LOGIN,
        });
        if (!isOtpValid) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Invalid OTP",
            };
            return res.status(HttpStatusCode.UNAUTHORIZED).json(responseData);
        }

        const existingUser = await UserDb.findOne({ mobile: mobileNumber }).select({
            _id: 1,
            password: 1,
        });

        if (existingUser) {
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Mobile login successful",
                data: {
                    password: existingUser.password,
                    userId: existingUser._id,
                },
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        }

        const newUser: UserType = {
            username: "You",
            loginType: Login.MOBILE,
            mobile: mobileNumber,
            password: UUIDModule.instance.generateUUID(),
            profilePicture: ConstData.DEFAULT_PROFILE_PICTURE,
            wallet: 0,
            deviceType: req.body.deviceType || Device.UNKNOWN,
            deviceId: req.body.deviceId || null,
            isBanned: false,
            isDeleted: false,
            gender: Gender.UNKNOWN,
        };

        try {
            const userData = await UserDb.create(newUser);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Mobile login successful",
                data: {
                    password: userData.password,
                    userId: userData._id,
                },
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error instanceof Error ? error.message : "Failed to create mobile user",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async autoLogin(req: Request, res: Response): Promise<Response> {
        const { error } = AuthValidator.instance.autoLoginSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };

            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const { userId, password, fcmToken, deviceId } = req.body;

        const userDetails = await UserDb.findOne({ _id: userId, password: password });

        if (!userDetails) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Invalid userId or password",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }

        if (userDetails.isBanned) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "User is banned",
            };
            return res.status(HttpStatusCode.FORBIDDEN).json(responseData);
        }

        userDetails.fcmToken = fcmToken || userDetails.fcmToken || null;
        userDetails.deviceId = deviceId || userDetails.deviceId || null;
        userDetails.lastLogin = new Date();

        if (EnvData.SERVER_ENV != "dev") {
            userDetails.password = UUIDModule.instance.generateUUID();
        }

        await userDetails.save();
        const jwtPayload: JwtPayload = {
            userId: userDetails._id.toString(),
            sessionId: UUIDModule.instance.generateUUID(),
            username: userDetails.username,
        };

        const jwtToken = Jwt.sign(jwtPayload, EnvData.JWT_SECRET.toString(), { expiresIn: "1d" });

        // Set Session ID in Redis with 1 day expiry
        await RedisClient.instance.setData(RedisKeys.session(userDetails._id.toString()), jwtPayload.sessionId, 86400);

        res.setHeader("Authorization", `Bearer ${jwtToken}`);

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Auto login successful",
            data: <UserType>{
                userId: userDetails._id,
                username: userDetails.username,
                loginType: userDetails.loginType,
                password: userDetails.password,
                wallet: userDetails.wallet,
                gender: userDetails.gender,
                dateOfBirth: userDetails.dateOfBirth,
                mobile: userDetails.mobile,
                email: userDetails.email,
            },
        };

        return res.status(HttpStatusCode.OK).json(responseData);
    }
}
