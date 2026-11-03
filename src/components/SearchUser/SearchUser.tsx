import React, { useCallback, useEffect, useState } from "react";
import { useDirectChatStore } from "../../utils/chatStore";
import { ImSpinner9 } from "react-icons/im";
import { useGetUserDetails } from "../../apis/hooks/chatApiHooks";
import { getCurrentUser } from "../../utils/currentUser";
import { buildDirectConversationId } from "../../utils/conversation";
import { IDirectChatLists } from "../../types/directChats.types";

interface SearchUserProps {
  searchMail: string;
  setSearchMail: React.Dispatch<React.SetStateAction<string>>;
  dialogOpen: boolean;
  setDialogOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleAddNewUser?: () => void;
}
export const SearchUser: React.FC<SearchUserProps> = ({
  searchMail,
  setSearchMail,
  dialogOpen,
  setDialogOpen,
  handleAddNewUser,
}) => {
  const [queryKey, setQueryKey] = useState<boolean>(false);

  const newAddedUser = useDirectChatStore((state) => state.newAddedUser);
  const setNewAddedUser = useDirectChatStore((state) => state.setNewAddedUser);
  const setSelectedUser = useDirectChatStore((state) => state.setSelectedUser);
  const setDirectMessages = useDirectChatStore((state) => state.setDirectMessages);
  const groupAddedUsers = useDirectChatStore((state) => state.groupAddedUsers);
  const setGroupAddedUsers = useDirectChatStore((state) => state.setGroupAddedUsers);

  const currentUser = getCurrentUser();

  const {
    data: userDetails,
    isLoading: userDetailsLoading,
    isError: userDetailsError,
  } = useGetUserDetails(searchMail, queryKey, { queryKey: [queryKey] });

  const foundUser: IDirectChatLists | undefined = userDetails?.data?.[0] && {
    _id: userDetails.data[0]._id,
    username: userDetails.data[0].username,
    profile: userDetails.data[0].profilePic,
  };

  const handleNewSearch = useCallback(() => {
    if (!searchMail) return;
    setQueryKey(!queryKey);
  }, [searchMail, queryKey]);

  const handleAddUser = () => {
    if (!foundUser || !currentUser) return;
    setSelectedUser(foundUser);
    setDirectMessages({
      conversationId: buildDirectConversationId(currentUser.userId, foundUser._id),
      sharedInfo: [],
    });
    setDialogOpen(!dialogOpen);
  };

  const handleAddToGroup = () => {
    if (!foundUser) return;
    if (!groupAddedUsers.some((user) => user._id === foundUser._id)) {
      setGroupAddedUsers([...groupAddedUsers, foundUser]);
    }
    setNewAddedUser(null);
    setSearchMail("");
    handleAddNewUser?.();
  };

  useEffect(() => {
    setNewAddedUser(foundUser || null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userDetails]);

  const handlePrimaryAction = foundUser
    ? handleAddNewUser
      ? handleAddToGroup
      : handleAddUser
    : handleNewSearch;

  return (
    <div className="flex flex-col w-full gap-4 p-4 justify-between items-center">
      <input
        type="email"
        required
        value={searchMail}
        onChange={(e) => setSearchMail(e.target.value)}
        placeholder="Enter email to find new people"
        className="w-full p-2 outline-none border-b border-brand/40 focus:border-brand rounded-[10px] bg-zinc-700 text-white"
      />

      <label>
        <span className="text-red-500 text-lg">
          {userDetailsError && "Could not find the user with above email id!"}
        </span>
        {newAddedUser && (
          <span className="font-bold text-lg underline capitalize">
            {handleAddNewUser
              ? `Add ${newAddedUser.username} to the group?`
              : `Are you sure you want to start a conversation with ${newAddedUser.username}?`}
          </span>
        )}
      </label>

      <button
        onClick={handlePrimaryAction}
        disabled={userDetailsLoading}
        className="p-2 px-4 bg-brand hover:bg-brand-dark transition-colors rounded-[10px]"
      >
        {userDetailsLoading ? (
          <ImSpinner9 className="w-8 h-8 animate-spin text-white" />
        ) : newAddedUser ? (
          "Add User"
        ) : (
          "Search"
        )}
      </button>
    </div>
  );
};
