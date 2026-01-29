import express from "express";
import UserController from "../controllers/user/user.controller";
import AddressController from "../controllers/user/address.controller";

export default class UserRoute {
    public static instance: UserRoute = new UserRoute();
    public router: express.Router = express.Router();
    private constructor() {
        this.initializeRoutes();
    }
    private initializeRoutes() {
        this.router.get("/", UserController.instance.getProfile.bind(UserController.instance));
        this.router.put("/", UserController.instance.updateProfile.bind(UserController.instance));

        this.router.post("/address", AddressController.instance.add.bind(AddressController.instance));
        this.router.get("/address", AddressController.instance.getAll.bind(AddressController.instance));
        this.router.put("/address/default/:addressId", AddressController.instance.setDefault.bind(AddressController.instance));
        this.router.get("/address/default", AddressController.instance.getDefault.bind(AddressController.instance));
        this.router.delete("/address/:addressId", AddressController.instance.delete.bind(AddressController.instance));
        this.router.put("/address/:addressId", AddressController.instance.update.bind(AddressController.instance));
    }
}
