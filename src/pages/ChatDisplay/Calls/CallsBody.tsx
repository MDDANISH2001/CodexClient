import React from "react";
import { IoCall, IoVideocam } from "react-icons/io5";
import { MdDialpad } from "react-icons/md";
import { useCallStore } from "../../../utils/callsStore";
import { CallsHeader } from "./CallsHeader";
import { CallDisplay } from "./CallDisplay";

export const CallsBody: React.FC = () => {
  const selectedCall = useCallStore((state) => state.selectedCall);

  return selectedCall ? (
    <div className="lg:w-3/4 w-full h-full rounded-e-[10px] bg-zinc-700 flex flex-col">
      <CallsHeader />
      <div className="p-4">
        <CallDisplay />
      </div>
    </div>
  ) : (
    <div className="lg:w-3/4 w-full h-full justify-center items-center rounded-e-[10px] bg-zinc-700 hidden md:flex flex-col gap-4">
      <div className="flex gap-6">
        <button
          title="Calling isn't available yet"
          className="bg-zinc-800 cursor-not-allowed opacity-40 rounded-[10px] p-4"
        >
          <IoCall className="w-10 h-10 text-zinc-500" />
        </button>
        <button
          title="Calling isn't available yet"
          className="bg-zinc-800 cursor-not-allowed opacity-40 rounded-[10px] p-4"
        >
          <IoVideocam className="w-10 h-10 text-zinc-500" />
        </button>
        <button
          title="Calling isn't available yet"
          className="bg-zinc-800 cursor-not-allowed opacity-40 rounded-[10px] p-4"
        >
          <MdDialpad className="w-10 h-10 text-zinc-500" />
        </button>
      </div>
      <p className="text-zinc-400 text-sm">
        Pick a call from the list to see its details. Calling is coming soon.
      </p>
    </div>
  );
};
