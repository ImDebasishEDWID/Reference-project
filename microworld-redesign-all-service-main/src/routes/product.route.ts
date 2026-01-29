import express from "express";
import ProductController from "../controllers/product/category.controller";

export default class ProductRoute {
    public static instance: ProductRoute = new ProductRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.get("/category", ProductController.instance.getCategoryList.bind(ProductController.instance));
    }
}
