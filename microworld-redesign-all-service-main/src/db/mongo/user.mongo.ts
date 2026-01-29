import mongoose, { Schema, Model } from "mongoose";
import { UserType } from "../../types/user.type";
import { Device, Gender, Login } from "../../utils/enum.utils";

type UserModel = Model<UserType>;

const UserSchema: Schema<UserType> = new Schema<UserType>(
    {
        loginType: { type: String, enum: Login, required: true, index: true },
        username: { type: String, required: true },
        email: { type: String, unique: true, sparse: true, index: true },
        mobile: { type: String, unique: true, sparse: true, index: true },
        dateOfBirth: { type: String },
        gender: { type: String, enum: Gender, index: true, sparse: true },
        wallet: { type: Number, default: 0 },
        password: { type: String, required: true, index: true },
        profilePicture: { type: String },
        deviceId: { type: String, default: null },
        deviceType: { type: String, enum: Device, required: true },
        fcmToken: { type: String, default: null },
        isBanned: { type: Boolean, default: false, index: true },
        isDeleted: { type: Boolean, default: false, index: true },
        defaultAddress: { type: Schema.Types.ObjectId, ref: "Address", default: null },
        lastLogin: { type: Date },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

const UserDb: UserModel = mongoose.model<UserType>("User", UserSchema);

export default UserDb;
