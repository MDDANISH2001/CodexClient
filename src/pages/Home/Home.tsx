import React, { useEffect } from "react";
import { SideBar } from "../../components/SideBar/SideBar";
import { ChatLists } from "../ChatList/ChatList";
import { CallList } from "../ChatList/CallList";
import { Display } from "../ChatDisplay/Display";
import { useDirectChatStore } from "../../utils/chatStore";
import { useGroupChatStore } from "../../utils/groupChatStore";
import { useFetchChatList } from "../../apis/hooks/chatApiHooks";
import { Profile } from "../Profile/Profile";
import { Settings } from "../Settings/Settings";
import { onReceiveMessage, offReceiveMessage } from "../../utils/socket";

export const Home: React.FC = () => {
  const resetChatStore = useDirectChatStore((state) => state.reset);
  const resetGroupStore = useGroupChatStore((state) => state.reset);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setChatList = useDirectChatStore((state) => state.setChatList);

  const { data: fetchedChatList } = useFetchChatList({
    queryKey: [selectedSection],
    enabled: selectedSection === "chats",
  });

  useEffect(() => {
    if (selectedSection === "chats") {
      setChatList(
        (fetchedChatList?.data || []).map((user: any) => ({
          _id: user._id,
          username: user.username,
          profile: user.profilePic,
          keys: user.keys,
          conversationId: user.conversationId,
        })),
      );
    }
  }, [selectedSection, fetchedChatList, setChatList]);

  useEffect(() => {
    const handleIncomingMessage = (incoming: any) => {
      const section = useDirectChatStore.getState().selectedSection;
      const sharedInfoEntry = {
        _id: incoming._id,
        message: incoming.message,
        attachments: incoming.attachments || [],
        messagedUserId: incoming.userId,
        messageSeen: false,
        createdAt: incoming.createdAt,
      };

      if (section === "groups") {
        const current = useGroupChatStore.getState().groupMessages;
        if (current) {
          useGroupChatStore.getState().setGroupMessages({
            ...current,
            sharedInfo: [...current.sharedInfo, sharedInfoEntry],
          });
        }
      } else {
        const current = useDirectChatStore.getState().directMessages;
        if (current) {
          useDirectChatStore.getState().setDirectMessages({
            ...current,
            sharedInfo: [...current.sharedInfo, sharedInfoEntry],
          });
        }
      }
    };

    onReceiveMessage(handleIncomingMessage);
    return () => offReceiveMessage(handleIncomingMessage);
  }, []);

  useEffect(() => {
    return () => {
      resetChatStore();
      resetGroupStore();
    };
  }, [resetChatStore, resetGroupStore]);

  return (
    <div className="w-full h-full flex bg-zinc-800 text-white">
      <SideBar />

      <div className="flex p-2 overflow-hidden w-full">
        {selectedSection === "profile" ? (
          <Profile />
        ) : selectedSection === "settings" ? (
          <Settings />
        ) : (
          <>
            {selectedSection === "calls" ? <CallList /> : <ChatLists />}
            <Display />
          </>
        )}
      </div>
    </div>
  );
};
