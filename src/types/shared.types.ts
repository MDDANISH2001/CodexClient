import { ISharedInfo } from "./directChats.types";
import { ICallData, ICallLists } from "./calls.types";

export interface Ikey {
    publicKey: string,
    privateKey: { 
        iv: string,
        encryptedMessage:string,
        tag: string,
    },
    rootKey: { 
        iv: string,
        encryptedMessage:string,
        tag: string,
    },
};

export interface IAttachment {
    title: string;
    docUrl: string;
}

export interface GroupedMessages {
    [key: string]: ISharedInfo[];
}

export interface GroupedCalls {
  [date: string]: {
    [userId: string]: {
      userId: string;
      username: string;
      userProfile: string;
      calls: ICallData[];
    };
  };
}