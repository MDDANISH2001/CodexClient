import { create } from "zustand";
import { IDirectChatLists, IDirectMessages } from "../types/directChats.types";

interface IDirectChatStore {
    reset: () => void;
    chatList: IDirectChatLists[];
    setChatList: (chatList: IDirectChatLists[]) => void;
    selectedUser: IDirectChatLists | null;
    setSelectedUser: (chat: IDirectChatLists | null) => void;
    selectedSection: string;
    setselectedSection: (section: string) => void;
    directMessages: IDirectMessages | null;
    setDirectMessages: (messages: IDirectMessages | null) => void;
    newAddedUser: IDirectChatLists | null;
    setNewAddedUser: (chatList: IDirectChatLists | null) => void;
    groupNewUsersArray: string[];
    setGroupNewUsersArray: (user: string[]) => void;
}

const initialState = {
    chatList: [],
    selectedUser: null,
    selectedSection: "chats",
    directMessages: {
        conversationId: "",
        sharedInfo: [],
    },
    newAddedUser: null,
    groupNewUsersArray: [],
};

export const useDirectChatStore = create<IDirectChatStore>((set, get) => ({
    ...initialState,
    reset: () => set({ ...initialState }),
    setChatList: (chatList) => set({ chatList: chatList }),
    setSelectedUser: (chat) => set({ selectedUser: chat }),
    setselectedSection: (section) => set({ selectedSection: section }),
    setDirectMessages: (messages) => set({ directMessages: messages }),
    setNewAddedUser: (chatList) => set({ newAddedUser: chatList }),
    setGroupNewUsersArray: (users) => set({ groupNewUsersArray: users }),
}));
