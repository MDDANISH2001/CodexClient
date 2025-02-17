import React from "react";
import { ISharedInfo } from "../../types/directChats.types";
import { IoCheckmarkDone } from "react-icons/io5";

interface ChatBubbleProps {
  messageObj: ISharedInfo;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({ messageObj }) => {
  const token =
    JSON.parse(localStorage.getItem("currentUser") as string) || "test_user";

  const isItMe = messageObj.messagedUserId === (token?.userId || token);
  return (
    <div
      className={`max-w-[45%] flex flex-col gap-2 relative rounded-[20px] pb-0 w-fit p-4 ${
        isItMe
          ? "bg-[#7881ff] text-white rounded-ee-none"
          : "bg-zinc-800 text-white rounded-es-none"
      }`}
    >
      {/* <label className='font-semibold'>{messageObj?.sender}</label> */}
      <label>{messageObj?.message}</label>
      <div className="w-full flex justify-end gap-2 pb-1">
        <label className="text-xs">
          {new Date(messageObj?.createdAt as Date).toLocaleTimeString()}
        </label>
        {isItMe && (
          <IoCheckmarkDone
            className={`${
              messageObj?.messageSeen ? "text-blue-700" : "text-white"
            }`}
          />
        )}
      </div>
    </div>
  );
};
