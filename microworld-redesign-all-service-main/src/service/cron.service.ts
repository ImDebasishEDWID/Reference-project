import { CronJob } from "cron";
import EnvData from "../data/env.data";

export default class CronJobsService {
    public static instance: CronJobsService = new CronJobsService();
    private everyMinuteCron: string = "* * * * *";

    private constructor() {}

    public initializeCronJobs() {
        if (EnvData.SERVER_ENV !== "dev" && process.env.name !== EnvData.SERVER_PRIMARY_INSTANCE_NAME) return;
        new CronJob(this.everyMinuteCron, () => {}, null, true, "Asia/Kolkata").start();
    }
}
