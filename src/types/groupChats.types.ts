import { IAttachment, Ikey } from "./shared.types";

export interface IGroupUsers {
    userId: string;
    isAdmin: boolean;
};

export interface IGroupMessages {
    message: string;
    attachments: IAttachment[];
    userId: string;
    userName: string;
    publicKey: string;
};

export interface IGroupChat {
    groupName: string;
    keys: Ikey;
    users: IGroupUsers[];
    messages: IGroupMessages[];
    groupProfile: string;
}