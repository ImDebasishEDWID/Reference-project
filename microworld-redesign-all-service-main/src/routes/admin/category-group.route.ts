import express from "express";
import CategoryGroupController from "../../controllers/admin/category-group.controller";

export default class CategoryRoute {
    public static instance: CategoryRoute = new CategoryRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/", CategoryGroupController.instance.createCategoryGroup.bind(CategoryGroupController.instance));
        this.router.get("/", CategoryGroupController.instance.listCategoryGroups.bind(CategoryGroupController.instance));
        this.router.put("/reorder", CategoryGroupController.instance.reorderCategoryGroups.bind(CategoryGroupController.instance));

        this.router.put("/:categoryGroupId", CategoryGroupController.instance.updateCategoryGroup.bind(CategoryGroupController.instance));
        this.router.delete("/:categoryGroupId", CategoryGroupController.instance.deleteCategoryGroup.bind(CategoryGroupController.instance));
        this.router.get("/:categoryGroupId", CategoryGroupController.instance.getCategoryGroupById.bind(CategoryGroupController.instance));
    }
}
