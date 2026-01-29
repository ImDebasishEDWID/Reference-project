export default class CommonUtils {
    public static instance: CommonUtils = new CommonUtils();
    private constructor() {}

    public getRandomInt(min: number, max: number): number {
        min = Math.ceil(min);
        max = Math.floor(max);
        return Math.floor(Math.random() * (max - min)) + min; // The maximum is exclusive and the minimum is inclusive
    }

    public generateRandomHexString(length: number): string {
        const characters = "abcdef0123456789";
        let result = "";
        for (let i = 0; i < length; i++) {
            const randomIndex = Math.floor(Math.random() * characters.length);
            result += characters.charAt(randomIndex);
        }
        return result;
    }

    public testFunc() {
        // let userName = "";
        // //Select User upto next Uppercase Letter
        // let result = userName.match(/^[a-z]+|[A-Z][a-z]*/g);
        // console.log("Test Function Called:", result);
    }
}
