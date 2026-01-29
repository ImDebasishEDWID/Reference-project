import express from "express";
import TagController from "../../controllers/admin/tag.controller";

export default class TagRoute {
    public static instance: TagRoute = new TagRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/", TagController.instance.create.bind(TagController.instance));
        this.router.get("/", TagController.instance.list.bind(TagController.instance));

        this.router.put("/:tagId", TagController.instance.update.bind(TagController.instance));
        this.router.delete("/:tagId", TagController.instance.delete.bind(TagController.instance));
        this.router.get("/:tagId", TagController.instance.byId.bind(TagController.instance));
    }
}
