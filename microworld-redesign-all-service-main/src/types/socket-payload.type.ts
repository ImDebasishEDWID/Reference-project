import { ResponseStatus, SocketEvents } from "../utils/enum.utils";

export type SocketPayloadType = {
    message: string;
    data?: {
        eventName: SocketEvents;
        eventData: object | string;
    };
    status: ResponseStatus;
    timestamp: number;
};
