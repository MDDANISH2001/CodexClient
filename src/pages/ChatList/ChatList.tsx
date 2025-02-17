import React, { useEffect, useState } from "react";
import { BiSolidMessageSquareAdd } from "react-icons/bi";
import directChatMock, { chatDataMock } from "../../utils/directChatMock";
import { useDirectChatStore } from "../../utils/chatStore";
import { DialogBox } from "../../components/DialogBox/DialogBox";
import { MdGroupAdd } from "react-icons/md";
import { CreateGroup } from "../../components/CreateGroup/CreateGroup";
import { SearchUser } from "../../components/SearchUser/SearchUser";

export const ChatLists: React.FC = () => {
  // const [newAddedUser, setNewAddedUser] = useState<IDirectChatLists | null>(null);
  const [dialogOpen, setDialogOpen] = useState<boolean>(false);
  const [searchMail, setSearchMail] = useState<string>("");
  const [groupDialogOpen, setGroupDialogOpen] = useState(false);

  const setSelectedUser = useDirectChatStore((state) => state.setSelectedUser);
  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const selectedSection = useDirectChatStore((state) => state.selectedSection);
  const setNewAddedUser = useDirectChatStore((state) => state.setNewAddedUser);
  const chatList = useDirectChatStore((state) => state.chatList);

  const setDirectMessages = useDirectChatStore(
    (state) => state.setDirectMessages
  );

  const handleChatClick = (index: number) => {
    setSelectedUser(directChatMock[index]);
    setDirectMessages(chatDataMock);
  };

  useEffect(() => {
    dialogOpen === false && setSearchMail("");
  }, [dialogOpen]);

  return (
    <div className="lg:w-1/4 w-[40%] h-full rounded-s-[10px] bg-zinc-700 border-r text-white border-black p-2 flex flex-col gap-2">
      <div className="flex justify-between items-center px-2">
        <label className="md:text-[2vw] font-bold text-xl capitalize">
          {selectedSection}
        </label>
        {selectedSection === "chats" && (
          <div
            className="cursor-pointer"
            onClick={() => {
              setDialogOpen(true);
              setNewAddedUser(null);
            }}
          >
            <BiSolidMessageSquareAdd className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 outline-none border-b border-blue-800 rounded-[10px] bg-zinc-800 text-white"
        />

        <div className="flex flex-col gap-2">
          {selectedSection === "groups" && (
            <button
              onClick={() => setGroupDialogOpen(true)}
              className="flex gap-4 items-center cursor-pointer hover:bg-zinc-800 p-2 rounded-[10px] transition-all duration-300 group"
            >
              <div className="bg-zinc-800 rounded-full p-4 group-hover:bg-zinc-700">
                <MdGroupAdd className="text-white w-5 h-5" />
              </div>
              <label className="cursor-pointer">Create New Group</label>
            </button>
          )}
          {chatList?.map((chat, index) => (
            <div
              key={index}
              onClick={() => handleChatClick(index)}
              className={`flex cursor-pointer gap-2 hover:bg-zinc-800 rounded-[10px] p-2 items-center transition-all duration-200 ${
                selectedUser?._id === chat?._id ? "bg-zinc-800" : ""
              }`}
            >
              <div
                className={`w-12 h-12 bg-center bg-cover bg-no-repeat rounded-full`}
                style={{ backgroundImage: `url(${chat?.profile})` }}
              />
              <label className="cursor-pointer font-semibold">
                {chat?.username}
              </label>
            </div>
          ))}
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
