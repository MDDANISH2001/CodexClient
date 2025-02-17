import React, { KeyboardEvent, useState, useEffect, useRef } from "react";
import { IoSend } from "react-icons/io5";
import { IDirectChatLists, ISharedInfo } from "../../../types/directChats.types";
import { ImAttachment } from "react-icons/im";
import { useDirectChatStore } from "../../../utils/chatStore";

export const DisplayFooter: React.FC = () => {
  const [message, setMessage] = useState<string>("");
  const setDirectMessages = useDirectChatStore((state) => state.setDirectMessages);
  const directMessages = useDirectChatStore((state) => state.directMessages);
  const setChatList = useDirectChatStore((state) => state.setChatList);
  const chatList = useDirectChatStore((state) => state.chatList);
  const newAddedUser = useDirectChatStore((state) => state.newAddedUser);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSendMessage = () => {
    if (!message.trim()) return;

    // Mock message object
    const newMessage: ISharedInfo = {
      message: message.trim(),
      attachments: [],
      messagedUserId: "test_user", // This would normally come from your auth state
      messageSeen: false,
      createdAt: new Date(),
    };

    // Add new message to the state
    if (directMessages) {
      setDirectMessages({
        ...directMessages,
        sharedInfo: [...directMessages.sharedInfo, newMessage],
        conversationId: directMessages.conversationId || "default_conversation_id",
      });
    }

    setChatList([newAddedUser as IDirectChatLists, ...chatList])

    // Clear the input after sending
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
      {/* <div className="flex gap-2 "> */}
        <ImAttachment className="w-5 h-5 text-white"/>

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
      {/* </div> */}
    </div>
  );
};
