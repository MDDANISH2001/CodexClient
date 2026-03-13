import React, { useCallback, useState } from "react";
import { useDirectChatStore } from "../../utils/chatStore";
import { ImSpinner9 } from "react-icons/im";
import { useGetUserDetails } from "../../apis/hooks/chatApiHooks";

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
  const setDirectMessages = useDirectChatStore(
    (state) => state.setDirectMessages
  );

  const currentUser = JSON.parse(
    localStorage.getItem("codexUserData") as string
  );

  const {
    data: userDetails,
    isLoading: userDetailsLoading,
    isError: userDetailsError,
  } = useGetUserDetails(searchMail, queryKey, { queryKey: [queryKey] });

  const handleNewSearch = useCallback(() => {
    if (!searchMail) return;
    setQueryKey(!queryKey);

    userDetails?.data &&
      setNewAddedUser(
        userDetails?.data || {
          _id: "0893459834",
          username: "Danish",
          profile:
            "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
        }
      );
  }, [userDetails?.data]);

  const handleAddUser = () => {
    setSelectedUser(
      userDetails?.data || {
        _id: "0893459834",
        username: "Danish",
        profile:
          "https://as1.ftcdn.net/v2/jpg/07/12/32/52/1000_F_712325233_kjrzqykn2IzUi7fLbfZOVwT20QU8u1Mm.jpg",
      }
    );
    const convoId = currentUser?.userId + "_._" + newAddedUser?._id;
    setDirectMessages({ conversationId: convoId, sharedInfo: [] });
    setDialogOpen(!dialogOpen);
  };

  const handleUserAdded = handleAddNewUser ? handleNewSearch : handleAddUser;

  return (
    <div className="flex flex-col w-full gap-4 p-4 justify-between items-center">
      <input
        type="email"
        required
        value={searchMail}
        onChange={(e) => setSearchMail(e.target.value)}
        placeholder="Enter email to find new people"
        className="w-full p-2 outline-none border-b border-blue-800 rounded-[10px] bg-zinc-700 text-white"
      />

      <label>
        <span className="text-red-500 text-lg">
          {userDetailsError && "Could not find the user with above email id!"}
        </span>
        {newAddedUser && (
          <span className="font-bold text-lg underline text-black capitalize">
            Are you sure You want to start convertation with{" "}
            {newAddedUser?.username}
          </span>
        )}
      </label>

      <button
        onClick={newAddedUser ? () => handleUserAdded() : () => handleNewSearch()}
        disabled={userDetailsLoading}
        className="p-2 px-4 bg-blue-600 rounded-[10px]"
      >
        {userDetailsLoading ? (
          <ImSpinner9 className="w-8 h-8 animate-spin text-white" />
        ) : newAddedUser ? (
          "Add User"
        ) : (
          "Search"
        )}
      </button>

      {/* <button
            onClick={() => handleAddUser()}
            disabled={userDetailsLoading}
            className="p-2 px-4 bg-blue-600 rounded-[10px]"
          >
            {userDetailsLoading ? (
              <ImSpinner9 className="w-8 h-8 animate-spin text-white" />
            ) : newAddedUser ? (
              "Add User"
            ) : (
              "Search"
            )}
          </button> */}
    </div>
  );
};
