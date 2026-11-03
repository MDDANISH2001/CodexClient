import React from "react";
import { useNavigate } from "react-router-dom";
import { IoLogOutOutline } from "react-icons/io5";
import { clearSession } from "../../utils/currentUser";
import { useGlobalStore } from "../../utils/GlobalStore";
import { useDirectChatStore } from "../../utils/chatStore";
import { useGroupChatStore } from "../../utils/groupChatStore";
import { useCallStore } from "../../utils/callsStore";
import { disconnectSocket } from "../../utils/socket";

export const Settings: React.FC = () => {
  const navigate = useNavigate();
  const setIsLoginSuccess = useGlobalStore((state) => state.setIsLoginSuccess);

  const handleLogout = () => {
    disconnectSocket();
    clearSession();
    useDirectChatStore.getState().reset();
    useGroupChatStore.getState().reset();
    useCallStore.getState().reset();
    setIsLoginSuccess(false);
    navigate("/");
  };

  return (
    <div className="w-full h-full rounded-[10px] bg-zinc-700 flex flex-col gap-4 p-6">
      <h1 className="text-xl font-semibold">Settings</h1>

      <button
        onClick={handleLogout}
        className="flex items-center gap-3 bg-zinc-800 hover:bg-zinc-900 transition-colors rounded-[10px] p-3 w-full max-w-md text-left text-red-500"
      >
        <IoLogOutOutline className="w-5 h-5" />
        <span className="font-semibold">Log Out</span>
      </button>
    </div>
  );
};
