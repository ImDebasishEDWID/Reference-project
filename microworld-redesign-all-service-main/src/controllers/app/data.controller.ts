export default class DataController {
    public static instance: DataController = new DataController();
    private constructor() {}

    // public async getConstData(req: Request, res: Response): Promise<void | Response> {
    //     const appVersion: string = req.headers[HeadersKeys.xAppVersion] as string;
    //     const platform: Device = req.headers[HeadersKeys.xAppPlatform] as Device;

    //     const configData: ConfigInterface | null = await this.getConfigData(platform, appVersion);
    //     let finalResponse: ResponseInterface;
    //     if (!configData) {
    //         finalResponse = {
    //             status: ResponseStatus.ERROR,
    //             message: "Config data not found",
    //         };
    //         return res.status(HttpStatusCode.NOT_FOUND).json(finalResponse);
    //     }
    //     finalResponse = {
    //         status: ResponseStatus.SUCCESS,
    //         message: "Config data fetched successfully",
    //         data: {
    //             config: configData,
    //         },
    //     };
    //     return res.status(HttpStatusCode.OK).json(finalResponse);
    // }

    // private async getConfigData(platform: DeviceType, appVersion: string) {
    //     const baseConfigData = await this.getBaseConfigData(platform);
    //     const versionConfigData = await this.getVersionConfigData(platform, appVersion);

    //     if (!baseConfigData || !versionConfigData) {
    //         return null;
    //     }
    //     let finalConfigData: ConfigInterface = { ...baseConfigData, ...versionConfigData };
    //     finalConfigData = {
    //         appName: finalConfigData.appName,
    //         appVersion: finalConfigData.appVersion,
    //         platform: finalConfigData.platform,
    //         supportedLanguages: finalConfigData.supportedLanguages,
    //         privacyPolicyUrl: finalConfigData.privacyPolicyUrl,
    //         termsOfServiceUrl: finalConfigData.termsOfServiceUrl,
    //         contactEmail: finalConfigData.contactEmail,
    //         maintenanceMode: finalConfigData.maintenanceMode,
    //         maintenanceMessage: finalConfigData.maintenanceMessage,
    //         forceUpdate: finalConfigData.forceUpdate,
    //         softUpdate: finalConfigData.softUpdate,
    //         appStoreUrl: finalConfigData.appStoreUrl,
    //         playStoreUrl: finalConfigData.playStoreUrl,
    //     };
    //     return finalConfigData;
    // }

    // private async getBaseConfigData(platform: Device) {
    //     const baseConfigData = await ConfigDb.findOne({ platform: platform, appVersion: "base" }).lean();
    //     return baseConfigData;
    // }

    // private async getVersionConfigData(platform: Device, appVersion: string) {
    //     const versionConfigData = await ConfigDb.findOne({ platform: platform, appVersion: appVersion }).lean();
    //     return versionConfigData;
    // }
}
