import { Schema } from "mongoose";
import { AddressCategory } from "../utils/enum.utils";
import { UserType } from "./user.type";

export type AddressType = {
    _id?: string | Schema.Types.ObjectId;
    userId: string | Schema.Types.ObjectId | UserType;
    addressCategory: AddressCategory;
    fullName: string;
    mobile: string;
    completeAddress: string;
    city: string;
    state: string;
    pinCode: string;
    createdAt?: Date;
    updatedAt?: Date;
    isDeleted: boolean;
    isDefault?: boolean;
};
