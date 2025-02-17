import React from "react";
import { DisplayHeader } from "./Chats/DisplayHeader";
import { useDirectChatStore } from "../../utils/chatStore";
import { BubbleDisplay } from "./Chats/BubbleDisplay";
import { DisplayFooter } from "./Chats/DisplayFooter";
import logo from "../../assets/logo.png";
import { IoCall, IoVideocam } from "react-icons/io5";
import { MdDialpad } from "react-icons/md";
import { CallsBody } from "./Calls/CallsBody";

export const Display: React.FC = () => {
  const selectedChat = useDirectChatStore((state) => state.selectedUser);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);

  return selectedSection === "chats" && selectedChat ? (
    <div className="lg:w-3/4 w-[60%] h-full rounded-e-[10px] bg-[url(src/assets/chatDisplayBg.webp)] bg- flex flex-col">
      <DisplayHeader section="chats" />
      <BubbleDisplay />
      <DisplayFooter />
    </div>
  ) : selectedSection === "calls" ? (
    <CallsBody />
  ) : (
    <div className="lg:w-3/4 w-[60%] h-full rounded-e-[10px] bg-zinc-700 flex flex-col">
      <div className="flex-1 flex items-center justify-center flex-col gap-2">
        <img src={logo} alt="logo" className="h-16" />
        <label className="font-[Tangerine] font-extrabold text-5xl">
          Codex Chat
        </label>
      </div>
    </div>
  );
};
