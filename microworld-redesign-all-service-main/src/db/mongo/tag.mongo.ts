import mongoose, { Schema, Model } from "mongoose";
import { TagType } from "../../types/tag.type";
import { Children } from "../../utils/enum.utils";

type TagModel = Model<TagType>;

const TagSchema: Schema<TagType> = new Schema<TagType>(
    {
        childrenType: {
            type: String,
            required: true,
            enum: Children,
            index: true,
        },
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
    },
    {
        timestamps: {
            currentTime: () => new Date().getTime() + 5.5 * 60 * 60 * 1000,
        },
        versionKey: false,
    }
);

export const TagDb: TagModel = mongoose.model<TagType>("Tag", TagSchema);
