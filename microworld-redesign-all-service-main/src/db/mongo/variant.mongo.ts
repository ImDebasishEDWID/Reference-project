import mongoose, { Schema, Model } from "mongoose";
import { VariantType } from "../../types/variant.type";

type VariantModel = Model<VariantType>;

const VariantSchema: Schema<VariantType> = new Schema<VariantType>(
    {
        attribute: {
            type: String,
            required: true,
            trim: true,
        },
        values: {
            type: [String],
            required: true,
        },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const VariantDb: VariantModel = mongoose.model<VariantType>("Variant", VariantSchema);
