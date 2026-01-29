import { Schema } from "mongoose";
import { Device, Gender, Login } from "../utils/enum.utils";
import { AddressType } from "./address.type";

export type UserType = {
    _id?: string | Schema.Types.ObjectId;
    loginType: Login;
    username: string;
    email?: string;
    mobile?: string;
    dateOfBirth?: string;
    gender?: Gender;
    password?: string;
    profilePicture?: string;
    wallet: number;
    deviceId?: string;
    deviceType?: Device;
    fcmToken?: string;
    isBanned?: boolean;
    isDeleted?: boolean;
    defaultAddress?: string | Schema.Types.ObjectId | AddressType;
    lastLogin?: Date;
    createdAt?: Date;
    updatedAt?: Date;
};
