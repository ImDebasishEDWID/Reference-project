import mongoose, { Schema, Model } from "mongoose";
import { CategoryType } from "../../types/category.type";

type CategoryModel = Model<CategoryType>;

const categorySchema: Schema<CategoryType> = new Schema<CategoryType>(
    {
        categoryGroupIds: [
            {
                type: Schema.Types.ObjectId,
                ref: "CategoryGroup",
                required: true,
                index: true,
            },
        ],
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
        categorySpecific: {
            type: Schema.Types.Mixed,
            default: {},
        },
        tags: [
            {
                type: Schema.Types.ObjectId,
                ref: "Tag",
            },
        ],
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const CategoryDb: CategoryModel = mongoose.model<CategoryType>("Category", categorySchema);
