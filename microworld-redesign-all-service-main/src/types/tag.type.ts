import { Schema } from "mongoose";
import { Children } from "../utils/enum.utils";

export type TagType = {
    _id?: Schema.Types.ObjectId;
    childrenType: Children;
    name: string;
    description: string;
    isActive: boolean;
    isDeleted: boolean;
    icon: string;
    createdAt?: Date;
    updatedAt?: Date;
};

// Action List
// - Create a Tag Category
// - Update a Tag Category
// - Delete a Tag Category
// - List all Tag Categories
// - Activate/Deactivate a Tag Category
// - Upload/Update Tag Category Icons
// - Get Tag Categories by Children Type
