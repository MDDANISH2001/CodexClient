import React, { useEffect, useState } from "react";
import { useDirectChatStore } from "../../utils/chatStore";
import { callsMock } from "../../utils/callsMock";
import { useCallStore } from "../../utils/callsStore";
import { groupCallsByUserAndDate } from "../../utils/groupCalls";
import { GroupedCalls } from "../../types/shared.types";
import { formatDate } from "../../utils/groupMessages";
import { CallType } from "../../components/CallType/CallType";
import { Avatar } from "../../components/Avatar/Avatar";

export const CallList: React.FC = () => {
  const setdirectMessages = useDirectChatStore(
    (state) => state.setDirectMessages
  );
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
    setSelectedCall({ ...call, username: username, userProfile: userProfile });
    setdirectMessages(null); // Clear direct messages when a call is selected
  };

  return (
    <div
      className={`${
        selectedCall ? "hidden md:flex" : "flex"
      } md:w-1/4 w-full h-full rounded-s-[10px] bg-zinc-700 border-r text-white border-black p-2 flex-col gap-2`}
    >
      <div className="flex justify-between items-center px-2">
        <label className="md:text-[2vw] font-bold text-xl capitalize">
          Calls
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Search"
          className="w-full p-2 outline-none border-b border-brand/40 focus:border-brand rounded-[10px] bg-zinc-800 text-white"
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
                    <Avatar src={user.userProfile} name={user.username} />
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
                      className={`${
                        call.callId === selectedCall?.callId
                          ? "bg-zinc-800 border-brand"
                          : "border-transparent"
                      } border-l-4 flex cursor-pointer gap-2 hover:bg-zinc-800 rounded-[10px] p-2 items-center transition-all duration-200`}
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
