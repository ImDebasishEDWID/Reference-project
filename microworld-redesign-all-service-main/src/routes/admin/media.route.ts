import express from "express";
import MediaController from "../../controllers/admin/media.controller";

export default class MediaRoute {
    public static instance: MediaRoute = new MediaRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/pic", MediaController.instance.picUpload.bind(MediaController.instance));
    }
}
