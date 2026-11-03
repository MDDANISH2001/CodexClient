export interface ICurrentUser {
  userId: string;
  email: string;
  userName: string;
  profilePic?: string;
}

export const getCurrentUser = (): ICurrentUser | null => {
  try {
    return JSON.parse(localStorage.getItem("codexUserData") as string) || null;
  } catch {
    return null;
  }
};

export const getAuthToken = (): string | null => {
  try {
    return JSON.parse(localStorage.getItem("codexLoginToken") as string) || null;
  } catch {
    return null;
  }
};

export const clearSession = (): void => {
  localStorage.removeItem("codexUserData");
  localStorage.removeItem("codexLoginToken");
};
