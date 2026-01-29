import { Schema } from "mongoose";
import { CategoryGroupType } from "./category-group.type";

export interface CategoryType {
    _id?: Schema.Types.ObjectId;
    categoryGroupIds?: (Schema.Types.ObjectId[] | CategoryGroupType)[];
    name: string;
    description: string;
    isActive: boolean;
    isDeleted?: boolean;
    icon: string;
    largeIcon: string;
    order: number;
    createdAt?: Date;
    updatedAt?: Date;
    categorySpecific?: Record<string, string | number | boolean | string[] | number[] | object>;
    tags?: (string | Schema.Types.ObjectId)[];
}

// Action List
// - Create a Category
// - Update a Category
// - Delete a Category
// - Get a Category by ID
// - List all Categories
// - Activate/Deactivate a Category
// - Assign/Change Category Group for a Category
// - Reorder Categories within a Category Group
// - Upload/Update Category Icons
// - Get Categories by Category Group
// - Manage Category Specific Attributes
// - Bulk Import/Export Categories
