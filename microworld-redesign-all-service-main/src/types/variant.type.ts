import { Schema } from "mongoose";

export type VariantType = {
    _id?: Schema.Types.ObjectId | string;
    attribute: string;
    values: string[];
};
