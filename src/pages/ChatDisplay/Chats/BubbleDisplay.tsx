import React, { useEffect, useRef } from "react";
import { ChatBubble } from "../../../components/ChatBubble/ChatBubble";
import { useDirectChatStore } from "../../../utils/chatStore";
import { useGroupChatStore } from "../../../utils/groupChatStore";
import { formatDate, groupMessagesByDate } from "../../../utils/groupMessages";
import { getCurrentUser } from "../../../utils/currentUser";

export const BubbleDisplay: React.FC = () => {
  const currentUser = getCurrentUser();
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const directMessages = useDirectChatStore((state) => state.directMessages);
  const groupMessages = useGroupChatStore((state) => state.groupMessages);
  const messageObj =
    selectedSection === "groups" ? groupMessages : directMessages;
  const groupedMessages = groupMessagesByDate(messageObj?.sharedInfo || []);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messageObj]);

  return (
    <div className="w-full h-full flex flex-col gap-2 overflow-y-auto p-2">
      {Object.entries(groupedMessages).map(([date, messages]) => (
        <div key={date} className="flex flex-col gap-2 h-fit">
          <div className="flex justify-center">
            <span className="bg-zinc-600 text-white px-4 py-1 rounded-full text-sm">
              {formatDate(date)}
            </span>
          </div>
          {messages.map((message, index) => (
            <div
              key={index}
              className={`w-full flex text-wrap ${
                message.messagedUserId === currentUser?.userId
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              <ChatBubble messageObj={message} />
            </div>
          ))}
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
};
