import express from "express";
import WalletController from "../controllers/wallet/wallet.controller";

export default class WalletRoute {
    public static instance: WalletRoute = new WalletRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.get("/", WalletController.instance.getWallet.bind(WalletController.instance));
    }
}
