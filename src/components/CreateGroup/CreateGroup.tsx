import React, { useState } from "react";
import { SearchUser } from "../SearchUser/SearchUser";
import { useDirectChatStore } from "../../utils/chatStore";
import groupDefault from '../../assets/groupDefault.svg'

interface CreateGroupProps {
  groupDialog: boolean;
  setGroupDialog: React.Dispatch<React.SetStateAction<boolean>>;
  userMail: string;
  setUserMail: React.Dispatch<React.SetStateAction<string>>;
}
export const CreateGroup: React.FC<CreateGroupProps> = ({
  groupDialog,
  setGroupDialog,
  userMail,
  setUserMail,
}) => {
  const [groupName, setGroupName] = useState<string>("");
  const [groupPofile, setGroupProfile] = useState<string>('./src/assets/groupDefault.svg'); // Default groupPofile

  const newGroupUsers = useDirectChatStore((state) => state.groupNewUsersArray);
  const setNewGroupUsers = useDirectChatStore(
    (state) => state.setGroupNewUsersArray
  );
  const newAddedUser = useDirectChatStore((state) => state.newAddedUser);


  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      const imageUrl = URL.createObjectURL(file);
      setGroupProfile(imageUrl);
    }
  };

  const handleAddUser = () => {};

  return (
    <div className="flex items-center w-[60vw] h-[70vh] gap-4 flex-col p-4">
      <div className="flex flex-col items-center">
        <label htmlFor="fileInput" className="cursor-pointer">
          <div
            className="w-32 h-32 bg-zinc-700 rounded-full overflow-hidden flex items-center justify-center"
            style={{
              backgroundImage: `url(${groupPofile})`,
            //   backgroundSize: "3rem",
              backgroundSize:"cover",
              backgroundRepeat: "no-repeat",
              backgroundPosition: "center",
            }}
          ></div>
        </label>
        <input
          type="file"
          id="fileInput"
          accept="image/png, image/jpeg"
          className="hidden"
          onChange={handleImageChange}
        />
      </div>

      <div className="flex h-full w-full">
        <div className="w-full p-4 flex-col border-e border-black flex justify-center items-center px-4">
          <div className="flex flex-col gap-2 p-4 w-full">
            <label className="text-xl font-semibold">Group Name</label>
            <input
              type="email"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Enter the group name"
              required
              className="w-full p-2 outline-none border-b border-blue-800 rounded-[10px] bg-zinc-700 text-white"
            />
          </div>

          <SearchUser
            dialogOpen={groupDialog}
            setDialogOpen={setGroupDialog}
            searchMail={userMail}
            setSearchMail={setUserMail}
            handleAddNewUser={() => handleAddUser()}
          />
        </div>

        <div className="w-full p-4 border-s border-black">
          <label className="text-2xl font-semibold">Added Users</label>
        </div>
      </div>
    </div>
  );
};
