import express from "express";
import VariantController from "../../controllers/admin/variant.controller";

export default class VariantRoute {
    public static instance: VariantRoute = new VariantRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/", VariantController.instance.create.bind(VariantController.instance));
        this.router.get("/", VariantController.instance.list.bind(VariantController.instance));
        this.router.put("/:variantId", VariantController.instance.update.bind(VariantController.instance));
    }
}
