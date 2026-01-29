import { Request, Response } from "express";
import { HeadersKeys, HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import UserDb from "../../db/mongo/user.mongo";
import { UserType } from "../../types/user.type";
import { ResponseType } from "../../types/response.type";

export default class WalletController {
    public static instance: WalletController = new WalletController();
    private constructor() {}

    public async getWallet(req: Request, res: Response): Promise<Response> {
        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const wallet: UserType | null = await UserDb.findById(userId).select({ wallet: 1 }).lean();
        if (!wallet) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "User not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }
        console.log(wallet);

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Wallet fetched successfully",
            data: wallet.wallet.toString(),
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }
}
