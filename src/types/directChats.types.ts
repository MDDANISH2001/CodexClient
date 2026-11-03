import { IAttachment } from "./shared.types";

export interface IDirectChatLists {
    _id: string;
    username: string;
    profile: string;
    keys?: string;
    conversationId?: string;
}

export interface ISharedInfo {
    message: string;
    attachments: IAttachment[];
    messagedUserId: string;
    messageSeen: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    _id?: string;
};

export interface IDirectMessages {
    conversationId: string;
    sharedInfo: ISharedInfo[];
}