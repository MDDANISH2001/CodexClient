import React, { useEffect, useState } from "react";
import { useDirectChatStore } from "../../utils/chatStore";
import { callsMock } from "../../utils/callsMock";
import PhoneIcon from "../../utils/PhoneIcons";
import { useCallStore } from "../../utils/callsStore";
import { useGlobalStore } from "../../utils/GlobalStore";
import { groupCallsByUserAndDate } from "../../utils/groupCalls";
import { GroupedCalls } from "../../types/shared.types";
import { formatDate } from "../../utils/groupMessages";
import { CallType } from "../../components/CallType/CallType";

export const CallList: React.FC = () => {
  const setSelectedUser = useDirectChatStore((state) => state.setSelectedUser);
  const selectedUser = useDirectChatStore((state) => state.selectedUser);
  const setdirectMessages = useDirectChatStore(
    (state) => state.setDirectMessages
  );
  const isLoggedInUser = useGlobalStore((state) => state.isLoggedInUser);
  const setSelectedCall = useCallStore((state) => state.setSelectedCall);
  const selectedCall = useCallStore((state) => state.selectedCall);

  const [callsData, setCallsData] = useState<GroupedCalls>({});

  useEffect(() => {
    const groupedCalls = groupCallsByUserAndDate(callsMock);
    setCallsData(groupedCalls);
  }, []);

  const handleCallClick = (
    call: any,
    username: string,
    userProfile: string
  ) => {
    console.log('call :', call.callId);
    setSelectedCall({ ...call, username: username, userProfile: userProfile });
    setdirectMessages(null); // Clear direct messages when a call is selected
  };

  return (
    <div className="lg:w-1/4 w-[40%] h-full rounded-s-[10px] bg-zinc-700 border-r text-white border-black p-2 flex flex-col gap-2">
      <div className="flex justify-between items-center px-2">
        <label className="md:text-[2vw] font-bold text-xl capitalize">
          Calls
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 outline-none border-b border-blue-800 rounded-[10px] bg-zinc-800 text-white"
        />

        <div className="flex flex-col gap-2">
          {Object.entries(callsData).map(([date, users]) => (
            <div key={date} className="flex flex-col gap-2">
              <div className="flex justify-center">
                <span className="bg-zinc-600 text-white px-4 py-1 rounded-full text-sm">
                  {formatDate(date)}
                </span>
              </div>
              {Object.entries(users).map(([userId, user]) => (
                <div key={userId} className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-12 h-12 bg-center bg-cover bg-no-repeat rounded-full`}
                      style={{ backgroundImage: `url(${user.userProfile})` }}
                    />
                    <label className="font-semibold cursor-pointer">
                      {user.username}
                    </label>
                  </div>
                  {user.calls.map((call, index) => (
                    <div
                      key={index}
                      onClick={() =>
                        handleCallClick(call, user.username, user.userProfile)
                      }
                      className={`${call.callId === selectedCall?.callId ? "bg-zinc-800": ""} flex cursor-pointer gap-2 hover:bg-zinc-800 rounded-[10px] p-2 items-center transition-all duration-200`}
                    >
                      <CallType callData={call} className="text-xs" />
                      <label className="text-xs text-white cursor-pointer">
                        {call.callTime}
                      </label>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
