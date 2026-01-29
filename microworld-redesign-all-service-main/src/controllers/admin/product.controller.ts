import { Request, Response } from "express";
import ProductValidator from "../../validators/admin/product.validator";
import { ResponseType } from "../../types/response.type";
import { HttpStatusCode, ResponseStatus } from "../../utils/enum.utils";
import { ProductType } from "../../types/product.type";
import { ProductDb } from "../../db/mongo/product.mongo";
import DateModule from "../../modules/date.module";
import UUIDModule from "../../modules/uuid.modules";

export default class ProductController {
    public static instance: ProductController = new ProductController();
    private constructor() {}

    public async create(req: Request, res: Response): Promise<Response> {
        const { error } = ProductValidator.instance.createSchema.validate(req.body || {});
        if (error) {
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: error.message,
            };
            return res.status(HttpStatusCode.BAD_REQUEST).json(responseData);
        }

        const newProduct: ProductType = req.body;
        newProduct.status = newProduct.status || {};
        newProduct.status.publishedAt = DateModule.instance.getCurrentDate();
        newProduct.sku = UUIDModule.instance.generateSKU();
        try {
            const resp = await ProductDb.create(newProduct);
            const responseData: ResponseType = {
                status: ResponseStatus.SUCCESS,
                message: "Product created successfully",
                data: resp._id,
            };
            return res.status(HttpStatusCode.OK).json(responseData);
        } catch (error) {
            console.log(error);
            const responseData: ResponseType = {
                status: ResponseStatus.ERROR,
                message: "Failed to create product",
            };
            return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json(responseData);
        }
    }
}
