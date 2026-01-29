export enum ResponseStatus {
    SUCCESS = "success",
    ERROR = "error",
    FAIL = "fail",
}

export enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
    PATCH = "PATCH",
    DELETE = "DELETE",
}

export enum HttpStatusCode {
    OK = 200,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    INTERNAL_SERVER_ERROR = 500,
    SERVICE_UNAVAILABLE = 503,
    GATEWAY_TIMEOUT = 504,
    BAD_GATEWAY = 502,
    UNPROCESSABLE_ENTITY = 422,
    CONFLICT = 409,
    TOO_MANY_REQUESTS = 429,
    NOT_IMPLEMENTED = 501,
    MOVED_PERMANENTLY = 301,
}

export enum Login {
    GUEST = "guest",
    MOBILE = "mobile",
}

export enum Device {
    IOS = "ios",
    ANDROID = "android",
    WEB = "web",
    UNKNOWN = "unknown",
}

export enum HeadersKeys {
    xAppVersion = "x-app-version",
    xAppPlatform = "x-app-platform",
    xAppId = "x-app-id",
    xUserId = "x-user-id",
    xUsername = "x-username",
    xSessionId = "x-session-id",
}

export enum Gender {
    MALE = "male",
    FEMALE = "female",
    UNKNOWN = "unknown",
}

export enum SocketEvents {}

export enum OtpContext {
    LOGIN = "login",
    SIGNUP = "signup",
    FORGOT_PASSWORD = "forgot_password",
    VERIFY_MOBILE = "verify_mobile",
}

export enum AddressCategory {
    HOME = "home",
    WORK = "work",
    // OTHER = "other",
}

export enum Children {
    CATEGORY = "category",
    PRODUCT = "product",
}

export enum Currency {
    INR = "INR",
}

export enum WeightUnit {
    KG = "kg",
    GMS = "gms",
}

export enum DimensionUnit {
    CM = "cm",
    M = "m",
}

export enum DeliveryOptions {
    STANDARD = "Standard shipping",
    EXPRESS = "Express delivery",
    OVERNIGHT = "Overnight shipping",
    SAME_DAY = "Same day delivery",
    FREE_SHIPPING = "Free shipping",
}
