import React, { useEffect, useState } from "react";
import { BiSolidMessageSquareAdd } from "react-icons/bi";
import { useDirectChatStore } from "../../utils/chatStore";
import { useGroupChatStore } from "../../utils/groupChatStore";
import { useFetchGroupChatList } from "../../apis/hooks/groupApiHooks";
import { DialogBox } from "../../components/DialogBox/DialogBox";
import { MdGroupAdd } from "react-icons/md";
import { CreateGroup } from "../../components/CreateGroup/CreateGroup";
import { SearchUser } from "../../components/SearchUser/SearchUser";
import { Avatar } from "../../components/Avatar/Avatar";

export const ChatLists: React.FC = () => {
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [searchMail, setSearchMail] = useState<string>("");
  const [groupDialogOpen, setGroupDialogOpen] = useState(false);

  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setSelectedUser = useDirectChatStore((state) => state.setSelectedUser);
  const setNewAddedUser = useDirectChatStore((state) => state.setNewAddedUser);
  const chatList = useDirectChatStore((state) => state.chatList);

  const selectedGroup = useGroupChatStore((state) => state.selectedGroup);
  const setSelectedGroup = useGroupChatStore((state) => state.setSelectedGroup);
  const groupList = useGroupChatStore((state) => state.groupList);
  const setGroupList = useGroupChatStore((state) => state.setGroupList);

  const { data: fetchedGroupList } = useFetchGroupChatList({
    queryKey: [selectedSection],
    enabled: selectedSection === "groups",
  });

  useEffect(() => {
    if (selectedSection === "groups") {
      setGroupList(fetchedGroupList?.data || []);
    }
  }, [selectedSection, fetchedGroupList, setGroupList]);

  const hasSelection = Boolean(selectedUser || selectedGroup);

  useEffect(() => {
    if (!dialogOpen) setSearchMail("");
  }, [dialogOpen]);

  return (
    <div
      className={`${
        hasSelection ? "hidden md:flex" : "flex"
      } md:w-1/4 w-full h-full rounded-s-[10px] bg-zinc-700 border-r text-white border-black p-2 flex-col gap-2`}
    >
      <div className="flex justify-between items-center px-2">
        <label className="md:text-[2vw] font-bold text-xl capitalize">
          {selectedSection}
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 outline-none border-b border-brand/40 focus:border-brand rounded-[10px] bg-zinc-800 text-white"
        />

        <div className="flex flex-col gap-2">
          {selectedSection === "groups" ? (
            <button
              onClick={() => setGroupDialogOpen(true)}
              className="flex gap-4 items-center cursor-pointer hover:bg-zinc-800 p-2 rounded-[10px] transition-all duration-300 group"
            >
              <div className="bg-zinc-800 rounded-full p-4 group-hover:bg-zinc-700">
                <MdGroupAdd className="text-white w-5 h-5" />
              </div>
              <label className="cursor-pointer">Create New Group</label>
            </button>
          ) : (
            <button
              onClick={() => {
                setDialogOpen(true);
                setNewAddedUser(null);
              }}
              className="flex gap-4 items-center cursor-pointer hover:bg-zinc-800 p-2 rounded-[10px] transition-all duration-300 group"
            >
              <div className="bg-zinc-800 rounded-full p-4 group-hover:bg-zinc-700">
                <BiSolidMessageSquareAdd className="text-white w-5 h-5" />
              </div>
              <label className="cursor-pointer">Start New Chat</label>
            </button>
          )}

          {selectedSection === "groups"
            ? groupList?.map((group) => (
                <div
                  key={group._id}
                  onClick={() => setSelectedGroup(group)}
                  className={`flex cursor-pointer gap-2 hover:bg-zinc-800 rounded-[10px] p-2 items-center border-l-4 transition-all duration-200 ${
                    selectedGroup?._id === group._id
                      ? "bg-zinc-800 border-brand"
                      : "border-transparent"
                  }`}
                >
                  <Avatar src={group?.groupProfile} name={group?.groupName} />
                  <label className="cursor-pointer font-semibold">
                    {group?.groupName}
                  </label>
                </div>
              ))
            : chatList?.map((chat) => (
                <div
                  key={chat._id}
                  onClick={() => setSelectedUser(chat)}
                  className={`flex cursor-pointer gap-2 hover:bg-zinc-800 rounded-[10px] p-2 items-center border-l-4 transition-all duration-200 ${
                    selectedUser?._id === chat?._id
                      ? "bg-zinc-800 border-brand"
                      : "border-transparent"
                  }`}
                >
                  <Avatar src={chat?.profile} name={chat?.username} />
                  <label className="cursor-pointer font-semibold">
                    {chat?.username}
                  </label>
                </div>
              ))}

          {selectedSection === "chats" && chatList?.length === 0 && (
            <p className="text-zinc-400 text-sm text-center mt-4 px-4">
              No conversations yet. Tap "Start New Chat" above to find someone
              by email and say hello.
            </p>
          )}

          {selectedSection === "groups" && groupList?.length === 0 && (
            <p className="text-zinc-400 text-sm text-center mt-4 px-4">
              You're not in any groups yet. Tap "Create New Group" above to
              start one.
            </p>
          )}
        </div>
      </div>

      <DialogBox isOpen={groupDialogOpen} setIsOpen={setGroupDialogOpen}>
        <CreateGroup
          groupDialog={groupDialogOpen}
          setGroupDialog={setGroupDialogOpen}
          userMail={searchMail}
          setUserMail={setSearchMail}
        />
      </DialogBox>

      <DialogBox isOpen={dialogOpen} setIsOpen={setDialogOpen}>
        <SearchUser
          searchMail={searchMail}
          setSearchMail={setSearchMail}
          dialogOpen={dialogOpen}
          setDialogOpen={setDialogOpen}
        />
      </DialogBox>
    </div>
  );
};
