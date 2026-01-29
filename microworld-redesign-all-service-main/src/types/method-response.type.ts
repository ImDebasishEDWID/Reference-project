export type MethodResponseInterface<T> = {
    status: boolean;
    message?: string;
    data?: T;
};
