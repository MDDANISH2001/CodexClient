import React, { useEffect } from "react";
import { DisplayHeader } from "./Chats/DisplayHeader";
import { useDirectChatStore } from "../../utils/chatStore";
import { useGroupChatStore } from "../../utils/groupChatStore";
import { BubbleDisplay } from "./Chats/BubbleDisplay";
import { DisplayFooter } from "./Chats/DisplayFooter";
import logo from "../../assets/logo.png";
import chatDisplayBg from "../../assets/chatDisplayBg.webp";
import { CallsBody } from "./Calls/CallsBody";
import { useFetchMessages } from "../../apis/hooks/chatApiHooks";
import { useFetchGroupMessages } from "../../apis/hooks/groupApiHooks";
import { joinRoom, leaveRoom } from "../../utils/socket";

export const Display: React.FC = () => {
  const selectedChat = useDirectChatStore((state) => state.selectedUser);
  const setDirectMessages = useDirectChatStore(
    (state) => state.setDirectMessages,
  );
  const selectedGroup = useGroupChatStore((state) => state.selectedGroup);
  const setGroupMessages = useGroupChatStore((state) => state.setGroupMessages);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);

  const hasActiveConversation =
    (selectedSection === "chats" && !!selectedChat) ||
    (selectedSection === "groups" && !!selectedGroup);

  const conversationId = selectedChat?.conversationId || "";
  const { data: directMessagesData } = useFetchMessages(conversationId, {
    enabled: selectedSection === "chats" && !!conversationId,
  });

  const { data: groupMessagesData } = useFetchGroupMessages(
    selectedGroup?._id || "",
    {
      enabled: selectedSection === "groups" && !!selectedGroup,
    },
  );

  useEffect(() => {
    if (selectedSection === "chats" && conversationId) {
      setDirectMessages({
        conversationId,
        sharedInfo: (directMessagesData?.data || []).map((msg: any) => ({
          _id: msg._id,
          message: msg.message,
          attachments: msg.attachments || [],
          messagedUserId: msg.userId,
          messageSeen: false,
          createdAt: msg.createdAt,
        })),
      });
    }
  }, [selectedSection, conversationId, directMessagesData, setDirectMessages]);

  useEffect(() => {
    if (selectedSection === "groups" && selectedGroup) {
      setGroupMessages({
        conversationId: selectedGroup._id,
        sharedInfo: (groupMessagesData?.data?.messages || []).map(
          (msg: any) => ({
            _id: msg._id,
            message: msg.text,
            attachments: [],
            messagedUserId: msg.userId,
            messageSeen: false,
            createdAt: msg.createdAt,
          }),
        ),
      });
    }
  }, [selectedSection, selectedGroup, groupMessagesData, setGroupMessages]);

  useEffect(() => {
    const roomId =
      selectedSection === "groups" ? selectedGroup?._id : conversationId;
    if (!roomId) return;

    joinRoom(roomId);
    return () => leaveRoom(roomId);
  }, [selectedSection, selectedGroup, conversationId]);

  return hasActiveConversation ? (
    <div
      className="lg:w-3/4 w-full h-full rounded-e-[10px] bg-cover bg-center flex flex-col"
      style={{ backgroundImage: `url(${chatDisplayBg})` }}
    >
      <DisplayHeader section={selectedSection} />
      <BubbleDisplay />
      <DisplayFooter />
    </div>
  ) : selectedSection === "calls" ? (
    <CallsBody />
  ) : (
    <div className="lg:w-3/4 w-full h-full rounded-e-[10px] bg-zinc-700 hidden md:flex flex-col">
      <div className="flex-1 flex items-center justify-center flex-col gap-3 text-center px-8">
        <img src={logo} alt="logo" className="h-16" />
        <label className="font-[Tangerine] font-extrabold text-5xl">
          Codex Chat
        </label>
        <p className="text-zinc-400 max-w-sm">
          {selectedSection === "groups"
            ? "Pick a group from the list, or create a new one to start talking with everyone at once."
            : "Pick a conversation from the list, or start a new chat to say hello to someone."}
        </p>
      </div>
    </div>
  );
};
