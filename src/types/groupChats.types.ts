import { IAttachment, Ikey } from "./shared.types";

export interface IGroupUsers {
    userId: string;
    isAdmin: boolean;
};

export interface IGroupMessageObj {
    message: string;
    attachments: IAttachment[];
    userId: string;
    userName: string;
    publicKey: string;
};

export interface IGroupMessages {
    users: IGroupUsers[];
    messages: IGroupMessageObj[];
    groupProfile: string;
}

export interface IGroupChatList {
    groupId: string;
    groupName: string;
    groupProfile: string;
    key: Ikey;
} //first this should come and after this when user will click on the any group name then the messages should come in this way.