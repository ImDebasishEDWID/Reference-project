import express from "express";

export default class DataRoute {
    public static instance: DataRoute = new DataRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        // this.router.get("/setting", DataController.instance.getConstData.bind(DataController.instance));
    }
}
