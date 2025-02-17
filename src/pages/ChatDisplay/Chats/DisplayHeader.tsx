import React from "react";
import { useDirectChatStore } from "../../../utils/chatStore";
import { IoVideocam, IoCall, IoChatbubblesSharp } from "react-icons/io5";
import { useCallStore } from "../../../utils/callsStore";

interface DisplayHeaderProps {
  section: string;
  className?: string;
}

export const DisplayHeader: React.FC<DisplayHeaderProps> = ({
  section = "chats",
  className,
}) => {
  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const selectedCall = useCallStore((state) => state.selectedCall);

  return (
    <div
      className={`${className} border-b border-black bg-zinc-700 rounded-tr-[10px] h-[fit] py-2 items-center flex gap-2 justify-between px-4`}
    >
      <div className="flex items-center gap-2">
        <div
          className={`w-12 h-12 bg-center bg-cover bg-no-repeat rounded-full`}
          style={{ backgroundImage: `url(${selectedUser?.profile || selectedCall?.userProfile})` }}
        />

        <label className="cursor-pointer font-semibold">
          {selectedUser?.username || selectedCall?.username}
        </label>
      </div>

      <div className="flex bg-zinc-800 rounded-[10px] items-center">
        <div className="border-e border-zinc-700 p-2 px-4 cursor-pointer">
          <IoVideocam className="w-5 h-5 text-white" />
        </div>
        <div className="border-s border-zinc-700 p-2 px-4 cursor-pointer">
          <IoCall className="w-5 h-5 text-white" />
        </div>
        {section === "calls" && (
          <div className="border-s border-zinc-700 p-2 px-4 cursor-pointer">
            <IoChatbubblesSharp className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
    </div>
  );
};
