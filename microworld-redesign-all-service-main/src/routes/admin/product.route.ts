import express from "express";
import ProductController from "../../controllers/admin/product.controller";

export default class ProductRoute {
    public static instance: ProductRoute = new ProductRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/", ProductController.instance.create.bind(ProductController.instance));
    }
}
