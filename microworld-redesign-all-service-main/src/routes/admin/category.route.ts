import express from "express";
import CategoryController from "../../controllers/admin/category.controller";

export default class CategoryRoute {
    public static instance: CategoryRoute = new CategoryRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/", CategoryController.instance.createCategory.bind(CategoryController.instance));
        this.router.get("/", CategoryController.instance.categoryList.bind(CategoryController.instance));
        this.router.put("/reorder", CategoryController.instance.reorderCategories.bind(CategoryController.instance));

        this.router.put("/:categoryId", CategoryController.instance.updateCategory.bind(CategoryController.instance));
        this.router.delete("/:categoryId", CategoryController.instance.deleteCategory.bind(CategoryController.instance));
        this.router.get("/:categoryId", CategoryController.instance.getCategoryById.bind(CategoryController.instance));

        this.router.put("/group/:categoryId", CategoryController.instance.updateCategoryGroup.bind(CategoryController.instance));
        this.router.put("/attributes/:categoryId", CategoryController.instance.categorySpecificAttributesManage.bind(CategoryController.instance));
        this.router.put("/tags/:categoryId", CategoryController.instance.tagManagement.bind(CategoryController.instance));
    }
}
