import { Request, Response } from "express";
import AddressValidator from "../../validators/address.validator";
import { ResponseType } from "../../types/response.type";
import { HeadersKeys, HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import { AddressType } from "../../types/address.type";
import AddressDb from "../../db/mongo/address.mongo";
import UserDb from "../../db/mongo/user.mongo";
import CommonValidator from "../../validators/common.validator";

export default class AddressController {
    public static instance: AddressController = new AddressController();
    private constructor() {}

    public async add(req: Request, res: Response): Promise<Response> {
        const { error } = AddressValidator.instance.addAddress.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const userId: string = req.headers[HeadersKeys.xUserId] as string;

        const newAddress: AddressType = {
            userId: userId,
            addressCategory: req.body.addressType,
            fullName: req.body.fullName,
            mobile: req.body.mobile,
            completeAddress: req.body.completeAddress,
            city: req.body.city,
            state: req.body.state,
            pinCode: req.body.pinCode,
            isDeleted: false,
        };

        const resp = await AddressDb.create(newAddress);
        if (!resp) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to add address",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }

        if (req.body.isDefault === true) {
            await UserDb.findByIdAndUpdate(userId, { defaultAddress: resp._id });
        }

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Address added successfully",
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async getAll(req: Request, res: Response): Promise<Response> {
        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const { error } = AddressValidator.instance.paginationSchema.validate(req.query || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }
        const page: number = parseInt(req.query.page as string) || 1;
        const limit: number = parseInt(req.query.limit as string) || 10;
        const skip: number = (page - 1) * limit;

        const countData: number = await AddressDb.countDocuments({ userId: userId, isDeleted: false });
        if (countData === 0) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "No addresses found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }

        const defaultAddressId = await UserDb.findById(userId)
            .select("defaultAddress")
            .lean()
            .then((user) => user?.defaultAddress?.toString() || "");

        console.log("defaultAddressId", defaultAddressId);

        const addresses: AddressType[] = await AddressDb.find({ userId: userId, isDeleted: false }).skip(skip).limit(limit).lean();

        // Mark the default address
        addresses.forEach((address) => {
            if (address._id?.toString() === defaultAddressId) {
                address.isDefault = true;
            } else {
                address.isDefault = false;
            }
        });

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Addresses fetched successfully",
            data: {
                addresses: addresses,
                pagination: {
                    total: countData,
                    page: page,
                    limit: limit,
                    pages: Math.ceil(countData / limit),
                },
            },
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async delete(req: Request, res: Response): Promise<Response> {
        const { error } = CommonValidator.instance.idSchema.validate({
            id: req.params.addressId,
        });
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const addressId: string = req.params.addressId;

        const address = await AddressDb.findOne({ _id: addressId, userId: userId, isDeleted: false });
        if (!address) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Address not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }

        address.isDeleted = true;
        await address.save();

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Address deleted successfully",
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async setDefault(req: Request, res: Response): Promise<Response> {
        const { error } = CommonValidator.instance.idSchema.validate({
            id: req.params.addressId,
        });
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const addressId: string = req.params.addressId;

        const address = await AddressDb.findOne({ _id: addressId, userId: userId, isDeleted: false }).select("_id").lean();
        if (!address) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Address not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }

        await UserDb.findByIdAndUpdate(userId, { defaultAddress: addressId });

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Default address set successfully",
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async getDefault(req: Request, res: Response): Promise<Response> {
        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const defaultAddressId: string = await UserDb.findById(userId)
            .select("defaultAddress")
            .lean()
            .then((user) => user?.defaultAddress as string);
        if (!defaultAddressId) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "No default address set",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }
        const address = await AddressDb.findOne({ _id: defaultAddressId, userId: userId, isDeleted: false }).lean();
        if (!address) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Default address not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }
        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Default address fetched successfully",
            data: address,
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }

    public async update(req: Request, res: Response): Promise<Response> {
        const { error } = AddressValidator.instance.updateAddress.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const error2 = CommonValidator.instance.idSchema.validate({
            id: req.params.addressId,
        });
        if (error2.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error2.error?.message || "",
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const userId: string = req.headers[HeadersKeys.xUserId] as string;
        const addressId: string = req.params.addressId;

        const address = await AddressDb.findOne({ _id: addressId, userId: userId, isDeleted: false });
        if (!address) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Address not found",
            };
            return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
        }

        address.addressCategory = req.body.addressType || address.addressCategory;
        address.fullName = req.body.fullName || address.fullName;
        address.mobile = req.body.mobile || address.mobile;
        address.completeAddress = req.body.completeAddress || address.completeAddress;
        address.city = req.body.city || address.city;
        address.state = req.body.state || address.state;
        address.pinCode = req.body.pinCode || address.pinCode;

        const resp = await address.save();
        if (!resp) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update address",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }

        if (req.body.isDefault === true) {
            await UserDb.findByIdAndUpdate(userId, { defaultAddress: resp._id });
        }

        const responseData: ResponseType = {
            status: ResponseStatus.SUCCESS,
            message: "Address updated successfully",
        };
        return res.status(HttpStatusCode.OK).json(responseData);
    }
}
