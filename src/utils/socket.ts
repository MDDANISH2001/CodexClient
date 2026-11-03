import { io, Socket } from "socket.io-client";

let socket: Socket | null = null;

export const getSocket = (): Socket => {
  if (!socket) {
    socket = io(import.meta.env.VITE_API_URL, {
      withCredentials: true,
      autoConnect: true,
      transports: ["websocket"],
    });
  }
  return socket;
};

export const joinRoom = (roomId: string): void => {
  getSocket().emit("join_room", roomId);
};

export const leaveRoom = (roomId: string): void => {
  getSocket().emit("leave_room", roomId);
};

export interface ISendMessagePayload {
  roomId: string;
  chatType: "direct" | "group";
  message: string;
  senderId: string;
}

export const sendSocketMessage = (payload: ISendMessagePayload): void => {
  getSocket().emit("send_message", payload);
};

export const onReceiveMessage = (handler: (message: any) => void): void => {
  getSocket().on("receive_message", handler);
};

export const offReceiveMessage = (handler: (message: any) => void): void => {
  getSocket().off("receive_message", handler);
};

export const disconnectSocket = (): void => {
  socket?.disconnect();
  socket = null;
};
