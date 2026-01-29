import { Schema } from "mongoose";
import { CategoryType } from "./category.type";

export interface CategoryGroupType {
    _id?: string | Schema.Types.ObjectId;
    name: string;
    description: string;
    isActive: boolean;
    isDeleted: boolean;
    icon: string;
    largeIcon: string;
    order: number;
    categories?: CategoryType[];
    createdAt?: Date;
    updatedAt?: Date;
}
