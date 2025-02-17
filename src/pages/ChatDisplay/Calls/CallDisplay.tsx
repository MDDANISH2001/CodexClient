import React from "react";
import { useCallStore } from "../../../utils/callsStore";
import { DisplayHeader } from "../Chats/DisplayHeader";
import { CallType } from "../../../components/CallType/CallType";
import { ISelectedCall } from "../../../types/calls.types";

export const CallDisplay: React.FC = () => {
  const selectedCall = useCallStore((state) => state.selectedCall);
  console.log("selectedCall :", selectedCall);

  return (
    <div className="border border-zinc-800 rounded-[10px]">
      <DisplayHeader section="calls" className="rounded-t-[10px]" />

      <div className="flex gap-4 justify-between p-4">
        <CallType
          callData={selectedCall as ISelectedCall}
          callContent={`call started at ${new Date(
            selectedCall?.startTime as Date
          ).toLocaleTimeString()}`}
        />

        <div className="flex flex-col items-center">
          <label className="text-xs">Call End Time</label>
          {new Date(selectedCall?.endTime as Date).toLocaleTimeString()}
        </div>
      </div>
    </div>
  );
};
