import React from "react";
import { useDirectChatStore } from "../../../utils/chatStore";
import { useGroupChatStore } from "../../../utils/groupChatStore";
import { IoVideocam, IoCall, IoChatbubblesSharp, IoChevronBack } from "react-icons/io5";
import { useCallStore } from "../../../utils/callsStore";
import { Avatar } from "../../../components/Avatar/Avatar";

interface DisplayHeaderProps {
  section: string;
  className?: string;
}

export const DisplayHeader: React.FC<DisplayHeaderProps> = ({
  section = "chats",
  className,
}) => {
  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const setSelectedUser = useDirectChatStore((state) => state.setSelectedUser);
  const selectedCall = useCallStore((state) => state.selectedCall);
  const selectedGroup = useGroupChatStore((state) => state.selectedGroup);
  const setSelectedGroup = useGroupChatStore((state) => state.setSelectedGroup);

  const profile = selectedGroup?.groupProfile || selectedUser?.profile || selectedCall?.userProfile;
  const name = selectedGroup?.groupName || selectedUser?.username || selectedCall?.username;

  const handleBack = () => {
    if (section === "groups") {
      setSelectedGroup(null);
    } else {
      setSelectedUser(null);
    }
  };

  return (
    <div
      className={`${className} border-b border-black bg-zinc-700 rounded-tr-[10px] h-[fit] py-2 items-center flex gap-2 justify-between px-4`}
    >
      <div className="flex items-center gap-2">
        <button onClick={handleBack} className="md:hidden">
          <IoChevronBack className="w-6 h-6 text-white" />
        </button>

        <Avatar src={profile} name={name} />

        <label className="cursor-pointer font-semibold">
          {name}
        </label>
      </div>

      <div className="flex bg-zinc-800 rounded-[10px] items-center">
        <div
          title="Calling isn't available yet"
          className="border-e border-zinc-700 p-2 px-4 opacity-40 cursor-not-allowed"
        >
          <IoVideocam className="w-5 h-5 text-white" />
        </div>
        <div
          title="Calling isn't available yet"
          className="border-s border-zinc-700 p-2 px-4 opacity-40 cursor-not-allowed"
        >
          <IoCall className="w-5 h-5 text-white" />
        </div>
        {section === "calls" && (
          <div
            title="Coming soon"
            className="border-s border-zinc-700 p-2 px-4 opacity-40 cursor-not-allowed"
          >
            <IoChatbubblesSharp className="w-5 h-5 text-white" />
          </div>
        )}
      </div>
    </div>
  );
};
