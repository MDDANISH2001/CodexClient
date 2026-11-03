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
import { useGroupChatStore } from "../../utils/groupChatStore";

const TOP_NAV_ITEMS = [
  { section: "chats", label: "Chats", icon: IoChatbubblesSharp },
  { section: "calls", label: "Calls", icon: IoCall },
  { section: "groups", label: "Groups", icon: HiMiniUserGroup },
];

const BOTTOM_NAV_ITEMS = [
  { section: "profile", label: "Profile", icon: IoPersonCircleSharp },
  { section: "settings", label: "Settings", icon: IoSettings },
];

export const SideBar: React.FC = () => {
  const setselectedSection = useDirectChatStore(
    (state) => state.setselectedSection,
  );
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setSelectedChat = useDirectChatStore((state) => state.setSelectedUser);
  const setSelectedCall = useCallStore((state) => state.setSelectedCall);
  const setSelectedGroup = useGroupChatStore((state) => state.setSelectedGroup);

  const handleSelectedSection = (section: string) => {
    setselectedSection(section);
    setSelectedChat(null);
    setSelectedCall(null);
    setSelectedGroup(null);
  };

  const renderNavItem = ({
    section,
    label,
    icon: Icon,
  }: (typeof TOP_NAV_ITEMS)[number]) => {
    const isActive = selectedSection === section;
    return (
      <div
        key={section}
        onClick={() => handleSelectedSection(section)}
        className={`sidebar-item ${isActive ? "bg-zinc-700" : ""}`}
      >
        <Icon className={`w-5 h-5 ${isActive ? "text-brand" : "text-white"}`} />
        <span className={`text leading-0 ${isActive ? "text-brand" : ""}`}>
          {label}
        </span>
      </div>
    );
  };

  return (
    <div className="sidebar flex flex-col items-center justify-between">
      <div className="w-full p-2 flex flex-col gap-4 items-center inline-display-containers">
        <div className="flex items-center gap-2 hover:cursor-auto logo border-b border-white/40 pb-2 w-full justify-center">
          <img src={logo} alt="logo" className="h-7" />
          {/* <span className="text leading-0 text-2xl font-bold font-[Tangerine] whitespace-nowrap">
            Codex
          </span> */}
        </div>

        {TOP_NAV_ITEMS.map(renderNavItem)}
      </div>

      <div className="w-full p-2 flex flex-col gap-4 items-center inline-display-containers">
        {BOTTOM_NAV_ITEMS.map(renderNavItem)}
      </div>
    </div>
  );
};
