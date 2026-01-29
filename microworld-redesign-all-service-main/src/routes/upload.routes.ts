import express from "express";
import UploadController from "../controllers/media/upload.controller";

export default class UploadRoute {
    public static instance: UploadRoute = new UploadRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.post("/profile-pic", UploadController.instance.profilePicUpload.bind(UploadController.instance));
    }
}
