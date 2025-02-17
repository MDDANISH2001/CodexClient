import React from "react";
import "./sideBar.scss";
import { HiMiniUserGroup } from "react-icons/hi2";
import {
  IoChatbubblesSharp,
  IoCall,
  IoPersonCircleSharp,
  IoSettings,
} from "react-icons/io5";
import logo from "../../assets/logo.png";
import { useDirectChatStore } from "../../utils/chatStore";
import { useCallStore } from "../../utils/callsStore";

export const SideBar: React.FC = () => {
  const setselectedSection = useDirectChatStore(
    (state) => state.setselectedSection
  );
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setSelectedChat = useDirectChatStore((state) => state.setSelectedUser);
  const setSelectedCall = useCallStore((state) => state.setSelectedCall);

  const handleSelectedSection = (section: string) => {
    setselectedSection(section);
    setSelectedChat(null);
    setSelectedCall(null);
  };

  return (
    <div className="sidebar flex flex-col items-center justify-between">
      <div className="w-full p-2 flex flex-col gap-4 items-center inline-display-containers">
        <div className="items-center gap-2 hover:cursor-auto logo border-b border-white/40 pb-2">
          <img src={logo} alt="logo" className="h-7" />
          {/* <span className="text leading-0 text-3xl font-extrabold font-[Tangerine]">Codex</span> */}
        </div>

        <div
          onClick={() => handleSelectedSection("chats")}
          className={`sidebar-item ${
            selectedSection === "chats" ? "bg-zinc-700" : ""
          }`}
        >
          <IoChatbubblesSharp className="w-5 h-5 text-white" />
          <span className="text leading-0">Chats</span>
        </div>
        <div
          onClick={() => handleSelectedSection("calls")}
          className={`sidebar-item ${
            selectedSection === "calls" ? "bg-zinc-700" : ""
          }`}
        >
          <IoCall className="w-5 h-5 text-white" />
          <span className="text leading-0">Calls</span>
        </div>
        <div
          onClick={() => handleSelectedSection("groups")}
          className={`sidebar-item ${
            selectedSection === "groups" ? "bg-zinc-700" : ""
          }`}
        >
          <HiMiniUserGroup className="w-5 h-5 text-white" />
          <span className="text leading-0">Groups</span>
        </div>
      </div>

      <div className="w-full p-2 flex flex-col gap-4 items-center inline-display-containers">
        <div className="sidebar-item">
          <IoPersonCircleSharp className="w-5 h-5 text-white" />
          <span className="text leading-0">Profile</span>
        </div>
        <div className="sidebar-item">
          <IoSettings className="w-5 h-5 text-white" />
          <span className="text leading-0">Settings</span>
        </div>
      </div>
    </div>
  );
};
