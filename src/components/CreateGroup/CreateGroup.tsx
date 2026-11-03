import React, { useState } from "react";
import { SearchUser } from "../SearchUser/SearchUser";
import { useDirectChatStore } from "../../utils/chatStore";
import { useCreateGroup } from "../../apis/hooks/groupApiHooks";
import { getCurrentUser } from "../../utils/currentUser";
import { IoClose } from "react-icons/io5";
import { ImSpinner10 } from "react-icons/im";
import groupDefaultImg from "../../assets/groupDefault.svg";
import { Avatar } from "../Avatar/Avatar";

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
  const [groupProfile, setGroupProfile] = useState<string>(groupDefaultImg);

  const groupAddedUsers = useDirectChatStore((state) => state.groupAddedUsers);
  const setGroupAddedUsers = useDirectChatStore((state) => state.setGroupAddedUsers);

  const { mutate: createGroup, isPending } = useCreateGroup();

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && (file.type === "image/jpeg" || file.type === "image/png")) {
      const imageUrl = URL.createObjectURL(file);
      setGroupProfile(imageUrl);
    }
  };

  const handleRemoveUser = (userId: string) => {
    setGroupAddedUsers(groupAddedUsers.filter((user) => user._id !== userId));
  };

  const handleCreateGroup = () => {
    const currentUser = getCurrentUser();
    if (!groupName.trim() || !currentUser) return;

    const activeUsers = [
      { userId: currentUser.userId, isAdmin: true },
      ...groupAddedUsers.map((user) => ({ userId: user._id, isAdmin: false })),
    ];

    createGroup(
      { groupName: groupName.trim(), groupProfile, activeUsers },
      {
        onSuccess: () => {
          setGroupName("");
          setGroupProfile(groupDefaultImg);
          setGroupAddedUsers([]);
          setGroupDialog(false);
        },
      }
    );
  };

  return (
    <div className="flex items-center w-[90vw] md:w-[60vw] h-[80vh] md:h-[70vh] gap-4 flex-col p-4 overflow-y-auto">
      <h2 className="text-2xl font-semibold self-start">Create a New Group</h2>

      <div className="flex flex-col items-center">
        <label htmlFor="fileInput" className="cursor-pointer">
          <div
            className="w-32 h-32 bg-zinc-700 rounded-full overflow-hidden flex items-center justify-center"
            style={{
              backgroundImage: `url(${groupProfile})`,
              backgroundSize: "cover",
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

      <div className="flex flex-col md:flex-row h-full w-full gap-4">
        <div className="w-full md:border-e border-black flex flex-col items-center px-4 gap-2">
          <div className="flex flex-col gap-2 w-full">
            <label className="text-xl font-semibold">Group Name</label>
            <input
              type="text"
              value={groupName}
              onChange={(e) => setGroupName(e.target.value)}
              placeholder="Enter the group name"
              required
              className="w-full p-2 outline-none border-b border-brand/40 focus:border-brand rounded-[10px] bg-zinc-700 text-white"
            />
          </div>

          <SearchUser
            dialogOpen={groupDialog}
            setDialogOpen={setGroupDialog}
            searchMail={userMail}
            setSearchMail={setUserMail}
            handleAddNewUser={() => {}}
          />
        </div>

        <div className="w-full px-4 flex flex-col gap-2">
          <label className="text-xl font-semibold">
            Added Users ({groupAddedUsers.length})
          </label>
          <div className="flex flex-col gap-2 overflow-y-auto max-h-48 md:max-h-full">
            {groupAddedUsers.length === 0 && (
              <span className="text-sm text-zinc-400">
                Search and add people to this group.
              </span>
            )}
            {groupAddedUsers.map((user) => (
              <div
                key={user._id}
                className="flex items-center justify-between gap-2 bg-zinc-700 rounded-[10px] p-2"
              >
                <div className="flex items-center gap-2">
                  <Avatar src={user.profile} name={user.username} size="sm" />
                  <span>{user.username}</span>
                </div>
                <button onClick={() => handleRemoveUser(user._id)}>
                  <IoClose className="w-5 h-5 text-zinc-400 hover:text-white" />
                </button>
              </div>
            ))}
          </div>

          <button
            onClick={handleCreateGroup}
            disabled={isPending || !groupName.trim()}
            className="mt-auto flex justify-center items-center gap-2 bg-brand hover:bg-brand-dark disabled:opacity-50 text-white font-medium rounded-[10px] p-2"
          >
            {isPending ? (
              <ImSpinner10 className="animate-spin w-5 h-5" />
            ) : (
              "Create Group"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
