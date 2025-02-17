export interface ICallLists {
  _id: string;

  caller: {
    callerId: string;
    callerName: string;
    callerProfile: string;
  };

  recipient: {
    recipientId: string;
    recipientName: string;
    recipientProfile: string;
  };

  callStatus: "missed" | "answered" | "declined";
  mediaType: "audio" | "video";

  callTime: string;
  startTime: Date;
  endTime: Date;
  roomId?: string;

  createdAt?: Date;
}

export interface ISelectedCall {
  callId: string;
  callStatus: "missed" | "answered" | "declined";
  callType: "incoming" | "outgoing";
  endTime: Date;
  roomId?: string;
  startTime: Date;  
  username: string;
  userProfile: string;
}

export interface ICallData {
  callId: string;
  callStatus: string;
  callTime: string;
  startTime: Date;
  endTime: Date;
  roomId?: string;
  callType: "incoming" | "outgoing";
}
