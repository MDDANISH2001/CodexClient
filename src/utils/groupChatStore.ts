import { create } from "zustand";
import { IGroupChatList } from "../types/groupChats.types";
import { IDirectMessages } from "../types/directChats.types";

interface IGroupChatStore {
    reset: () => void;
    groupList: IGroupChatList[];
    setGroupList: (groupList: IGroupChatList[]) => void;
    selectedGroup: IGroupChatList | null;
    setSelectedGroup: (group: IGroupChatList | null) => void;
    groupMessages: IDirectMessages | null;
    setGroupMessages: (messages: IDirectMessages | null) => void;
}

const initialState = {
    groupList: [],
    selectedGroup: null,
    groupMessages: {
        conversationId: "",
        sharedInfo: [],
    },
};

export const useGroupChatStore = create<IGroupChatStore>((set) => ({
    ...initialState,
    reset: () => set({ ...initialState }),
    setGroupList: (groupList) => set({ groupList: groupList }),
    setSelectedGroup: (group) => set({ selectedGroup: group }),
    setGroupMessages: (messages) => set({ groupMessages: messages }),
}));
