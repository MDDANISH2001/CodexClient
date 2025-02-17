import { create } from "zustand";
import { ICallLists, ISelectedCall } from "../types/calls.types";

interface ICallListsStore {
    reset: () => void;
    callList: ICallLists[];
    setCallList: (callList: ICallLists[]) => void;
    selectedCall: ISelectedCall | null;
    setSelectedCall: (call: ISelectedCall | null) => void;
}

const initialState = {
    callList: [],
    selectedCall: null,
};

export const useCallStore = create<ICallListsStore>((set, get) => ({
    ...initialState,
    reset: () => set({ ...initialState }),
    setCallList: (callList) => set({ callList: callList }),
    setSelectedCall: (call) => set({ selectedCall: call }),
}));
