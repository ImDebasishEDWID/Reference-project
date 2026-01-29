import mongoose, { Schema, Model } from "mongoose";
import { CategoryGroupType } from "../../types/category-group.type";

type CategoryGroupModel = Model<CategoryGroupType>;

const categoryGroupSchema: Schema<CategoryGroupType> = new Schema<CategoryGroupType>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
            trim: true,
        },
        isActive: {
            type: Boolean,
            default: true,
            index: true,
        },
        isDeleted: {
            type: Boolean,
            default: false,
            index: true,
        },
        icon: {
            type: String,
            required: true,
            trim: true,
        },
        largeIcon: {
            type: String,
            required: true,
        },
        order: {
            type: Number,
            required: true,
            min: 0,
        },
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const CategoryGroupDb: CategoryGroupModel = mongoose.model<CategoryGroupType>("CategoryGroup", categoryGroupSchema);
