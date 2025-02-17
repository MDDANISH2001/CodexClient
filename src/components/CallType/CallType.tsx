import React from "react";
import PhoneIcon from "../../utils/PhoneIcons";
import { ICallData, ISelectedCall } from "../../types/calls.types";

interface CallTypeProps {
  callData: ICallData | ISelectedCall;
  className?: string;
  callContent?: string;
}

export const CallType: React.FC<CallTypeProps> = ({ callData, className, callContent}) => {
  return (
    <div className={`${className} flex items-center gap-2`}>
      <PhoneIcon
        variant={callData?.callType as "incoming" | "outgoing"}
        size={12}
        color={
          callData?.callStatus === "missed"
            ? "#FF0000"
            : callData?.callStatus === "answered"
            ? "#7881ff"
            : "#ffffff"
        }
      />
      <div
        className={`capitalize ${
          callData?.callStatus === "missed"
            ? "text-[#FF0000]"
            : callData?.callStatus === "answered"
            ? "text-[#7881ff]"
            : "text-[#ffffff]"
        }`}
      >
        {callData?.callType} {callContent}
      </div>
    </div>
  );
};
