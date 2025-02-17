import React, { useEffect } from "react";
import { SideBar } from "../../components/SideBar/SideBar";
import { ChatLists } from "../ChatList/ChatList";
import { CallList } from "../ChatList/CallList";
import { Display } from "../ChatDisplay/Display";
import { useDirectChatStore } from "../../utils/chatStore";
import { useFetchChatList } from "../../apis/hooks/chatApiHooks";
import directChatMock from "../../utils/directChatMock";

export const Home: React.FC = () => {
  const resetChatStore = useDirectChatStore((state) => state.reset);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setChatList = useDirectChatStore((state) => state.setChatList);
  // const chatList = useDirectChatStore((state) => state.chatList);

  const {
    data: fetchedChatList,
    isLoading: chatListLoading,
  } = useFetchChatList(
    selectedSection,
    { queryKey: [selectedSection] }
  );

  // useEffect(() => {
  //   if (chatList.length === 0) {
  //     setChatList(directChatMock);
  //   }
  // }, [chatList.length, setChatList]);

  useEffect(() => {
    setChatList(fetchedChatList?.data || directChatMock)
  },[selectedSection]);

  useEffect(() => {
    return () => {
      resetChatStore();
    };
  }, [resetChatStore]);


  return (
    <div className="w-full h-full flex bg-zinc-800 text-white">
      <SideBar />

      <div className="flex p-2 overflow-hidden bg- w-full">
        {selectedSection === "calls" ? <CallList /> : <ChatLists />}

        <Display />
      </div>
    </div>
  );
};
