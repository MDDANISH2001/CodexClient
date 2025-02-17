import { create } from "zustand";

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
    const currentUser = JSON.parse(localStorage.getItem("codexUserData") as string);
    return currentUser?.id || "test_user" === userId;
  },
}));
