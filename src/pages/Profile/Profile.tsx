import React from "react";
import { getCurrentUser } from "../../utils/currentUser";
import { IoMailOutline, IoPersonOutline } from "react-icons/io5";
import { Avatar } from "../../components/Avatar/Avatar";

export const Profile: React.FC = () => {
  const currentUser = getCurrentUser();

  return (
    <div className="w-full h-full rounded-[10px] bg-zinc-700 flex flex-col items-center gap-6 p-6 overflow-y-auto">
      <Avatar src={currentUser?.profilePic} name={currentUser?.userName} size="lg" />

      <div className="w-full max-w-md flex flex-col gap-4">
        <div className="flex items-center gap-3 bg-zinc-800 rounded-[10px] p-3">
          <IoPersonOutline className="w-5 h-5 text-zinc-400" />
          <div className="flex flex-col">
            <span className="text-xs text-zinc-400">Name</span>
            <span className="font-semibold">{currentUser?.userName}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-zinc-800 rounded-[10px] p-3">
          <IoMailOutline className="w-5 h-5 text-zinc-400" />
          <div className="flex flex-col">
            <span className="text-xs text-zinc-400">Email</span>
            <span className="font-semibold">{currentUser?.email}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
