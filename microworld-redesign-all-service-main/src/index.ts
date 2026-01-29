import express from "express";
import type { NextFunction, Request, Response } from "express";
import EnvData from "./data/env.data";
import { HttpStatusCode, ResponseStatus } from "./utils/enum.utils";
import { ResponseType } from "./types/response.type";
import MongoDB from "./db/mongo/db";

import AuthRoute from "./routes/auth.route";
import DataRoute from "./routes/data.routes";
import UserRoute from "./routes/user.route";
import UploadRoute from "./routes/upload.routes";
import WalletRoute from "./routes/wallet.route";
import CronJobsService from "./service/cron.service";
import CommonUtils from "./utils/common.utils";
import ProductRoute from "./routes/product.route";

//admin imports
import CategoryAdminRoute from "./routes/admin/category.route";
import CategoryGroupAdminRoute from "./routes/admin/category-group.route";
import MediaAdminRoute from "./routes/admin/media.route";
import TagAdminRoute from "./routes/admin/tag.route";
import VariantAdminRoute from "./routes/admin/variant.route";
import ProductAdminRoute from "./routes/admin/product.route";

// Initialize MongoDB connection
MongoDB.instance.connect().catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
    process.exit(1);
});

//Initialize Cron
CronJobsService.instance.initializeCronJobs();

CommonUtils.instance.testFunc();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req: Request, res: Response, next: NextFunction) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept,app-id,Authorization,platform,app-version,hash,x-access-token,app-type");
    res.header("Access-Control-Expose-Headers", "x-access-token,Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, PATCH");
    next();
});

// Routes
app.use("/api/v1/auth", AuthRoute.instance.router);
app.use("/api/v1/data", DataRoute.instance.router);
app.use("/api/v1/user", UserRoute.instance.router);
app.use("/api/v1/upload", UploadRoute.instance.router);
app.use("/api/v1/wallet", WalletRoute.instance.router);
app.use("/api/v1/products", ProductRoute.instance.router);

//Admin Routes
app.use("/api/v1/admin/category", CategoryAdminRoute.instance.router);
app.use("/api/v1/admin/category-group", CategoryGroupAdminRoute.instance.router);
app.use("/api/v1/admin/media", MediaAdminRoute.instance.router);
app.use("/api/v1/admin/tag", TagAdminRoute.instance.router);
app.use("/api/v1/admin/variant", VariantAdminRoute.instance.router);
app.use("/api/v1/admin/product", ProductAdminRoute.instance.router);

app.use(async (req: Request, res: Response) => {
    console.log(`Received request: ${req.method} ${req.originalUrl}`);

    const response: ResponseType = {
        status: ResponseStatus.ERROR,
        message: "Unauthorized access",
    };
    return res.status(HttpStatusCode.UNAUTHORIZED).json(response);
});

app.listen(EnvData.PORT, () => {
    console.log(`Proxy server is running on ${EnvData.SERVER_URL}`);
});
