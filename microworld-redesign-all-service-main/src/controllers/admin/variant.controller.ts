import { Request, Response } from "express";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import CommonValidator from "../../validators/common.validator";
import VariantValidator from "../../validators/admin/variant.validator";
import { VariantType } from "../../types/variant.type";
import { VariantDb } from "../../db/mongo/variant.mongo";

export default class VariantController {
    public static instance: VariantController = new VariantController();
    private constructor() {}

    public async create(req: Request, res: Response): Promise<Response> {
        const { error } = VariantValidator.instance.createVariantSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const newVariant: VariantType = {
            attribute: req.body.attribute,
            values: req.body.values,
        };

        try {
            const resp = await VariantDb.create(newVariant);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Variant created successfully",
                data: resp._id,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to create variant",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async update(req: Request, res: Response): Promise<Response> {
        const { error } = VariantValidator.instance.updateVariantSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const errorParams = CommonValidator.instance.idSchema.validate({
            id: req.params.variantId,
        });
        if (errorParams.error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: errorParams.error?.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const variantId: string = req.params.variantId;
        const updateData: Partial<VariantType> = {};

        if (req.body.attribute !== undefined) updateData.attribute = req.body.attribute;
        if (req.body.values !== undefined) updateData.values = req.body.values;

        try {
            const resp = await VariantDb.findByIdAndUpdate(variantId, updateData, { new: true }).lean();
            if (!resp) {
                const responseData: ResponseType = {
                    status: ResponseStatus.ERROR,
                    message: "Variant not found",
                };
                return res.status(HttpStatusCode.NOT_FOUND).json(responseData);
            }
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Variant updated successfully",
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to update variant",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }

    public async list(req: Request, res: Response): Promise<Response> {
        try {
            const variants = await VariantDb.find().lean();
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Variants fetched successfully",
                data: variants,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to fetch variants",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
