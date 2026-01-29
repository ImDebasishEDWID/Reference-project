// import WalletController from "../controllers/wallet/wallet.controller";
// import MethodResponseInterface from "../interface/method-response.interface";

export default class WalletService {
    public static instance: WalletService = new WalletService();
    private constructor() {}
    // public async spendGems(amount: number, userId: string): Promise<MethodResponseInterface<void>> {
    //     const respData: MethodResponseInterface<void> = await WalletController.instance.spendGems(userId, amount);
    //     return respData;
    // }
}
