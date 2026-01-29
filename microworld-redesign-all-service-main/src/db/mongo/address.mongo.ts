import mongoose, { Schema, Model } from "mongoose";
import { AddressType } from "../../types/address.type";
import { AddressCategory } from "../../utils/enum.utils";

type AddressModel = Model<AddressType>;

const AddressSchema: Schema<AddressType> = new Schema<AddressType>(
    {
        userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
        addressCategory: { type: String, required: true, enum: AddressCategory },
        fullName: { type: String, required: true },
        mobile: { type: String, required: true },
        completeAddress: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String, required: true },
        pinCode: { type: String, required: true },
        isDeleted: { type: Boolean, default: false, index: true },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

const AddressDb: AddressModel = mongoose.model<AddressType>("Address", AddressSchema);

export default AddressDb;
