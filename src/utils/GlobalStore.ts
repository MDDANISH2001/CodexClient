import { create } from "zustand";
import { getCurrentUser } from "./currentUser";

interface IGlobalStore {
  isLoginSuccess: boolean;
  setIsLoginSuccess: (isLoginSuccess: boolean) => void;
  isLoggedInUser: (userId: string) => boolean;
}

const initialState = {
  isLoginSuccess: false,
};

export const useGlobalStore = create<IGlobalStore>((set) => ({
  ...initialState,
  setIsLoginSuccess: (isLoginSuccess) =>
    set({ isLoginSuccess: isLoginSuccess }),
  isLoggedInUser: (userId: string) => {
    return getCurrentUser()?.userId === userId;
  },
}));
