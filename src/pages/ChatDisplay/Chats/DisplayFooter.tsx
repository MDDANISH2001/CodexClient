import React, { KeyboardEvent, useState, useEffect, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { ImAttachment } from "react-icons/im";
import { useDirectChatStore } from "../../../utils/chatStore";
import { useGroupChatStore } from "../../../utils/groupChatStore";
import { getCurrentUser } from "../../../utils/currentUser";
import { sendSocketMessage } from "../../../utils/socket";

export const DisplayFooter: React.FC = () => {
  const [message, setMessage] = useState<string>("");
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const directMessages = useDirectChatStore((state) => state.directMessages);
  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const selectedGroup = useGroupChatStore((state) => state.selectedGroup);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, [selectedUser, selectedGroup]);

  const handleSendMessage = () => {
    const trimmed = message.trim();
    if (!trimmed) return;

    const currentUser = getCurrentUser();
    if (!currentUser) return;

    const isGroup = selectedSection === "groups";
    const roomId = isGroup ? selectedGroup?._id : directMessages?.conversationId;
    if (!roomId) return;

    // The sent message is echoed back via the "receive_message" socket event,
    // which is what actually lands it in the open conversation's state.
    sendSocketMessage({
      roomId,
      chatType: isGroup ? "group" : "direct",
      message: trimmed,
      senderId: currentUser.userId,
    });

    setMessage("");
  };

  const handleKeyPress = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Prevent new line
      handleSendMessage();
    }
  };

  return (
    <div className="bg-zinc-700 w-full h-fit p-2 flex gap-2 items-center rounded-ee-[10px]">
      <ImAttachment
        title="Attachments aren't available yet"
        className="w-5 h-5 text-white opacity-40 cursor-not-allowed"
      />

      <textarea
        ref={textareaRef}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyPress}
        value={message}
        placeholder="Type a message..."
        className="w-full bg-zinc-800 resize-none h-[40px] max-h-[100px] outline-none text-white p-2 rounded-[10px]"
      />

      <button
        className=" text-white p-2 rounded-[10px]"
        onClick={handleSendMessage}
      >
        <IoSend className="w-6 h-6" />
      </button>
    </div>
  );
};
