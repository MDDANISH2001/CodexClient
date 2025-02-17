import React from "react";
import { IoCall, IoVideocam } from "react-icons/io5";
import { MdDialpad } from "react-icons/md";
import { useCallStore } from "../../../utils/callsStore";
import { CallsHeader } from "./CallsHeader";
import { CallDisplay } from "./CallDisplay";

export const CallsBody: React.FC = () => {
  const selectedCall = useCallStore((state) => state.selectedCall);

  return selectedCall ? (
    <div className="lg:w-3/4 w-[60%] h-full rounded-e-[10px] bg-zinc-700 flex flex-col">
      <CallsHeader />
      <div className="p-4">
        <CallDisplay />
      </div>
    </div>
  ) : (
    <div className="lg:w-3/4 w-[60%] h-full justify-center items-center rounded-e-[10px] bg-zinc-700 flex gap-6">
      <button
        title="Make Audio Call"
        onClick={() => {}}
        className="bg-zinc-800 cursor-pointer rounded-[10px] p-4"
      >
        <IoCall className="w-10 h-10 text-zinc-500" />
      </button>
      <button
        title="Make Video Call"
        onClick={() => {}}
        className="bg-zinc-800 cursor-pointer rounded-[10px] p-4"
      >
        <IoVideocam className="w-10 h-10 text-zinc-500" />
      </button>
      <button
        title="Make A New Call"
        onClick={() => {}}
        className="bg-zinc-800 cursor-pointer rounded-[10px] p-4"
      >
        <MdDialpad className="w-10 h-10 text-zinc-500" />
      </button>
    </div>
  );
};
