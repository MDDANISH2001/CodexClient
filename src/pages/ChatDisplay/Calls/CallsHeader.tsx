import React from "react";
import { IoCloseCircle } from "react-icons/io5";
import { useCallStore } from "../../../utils/callsStore";

export const CallsHeader: React.FC = () => {
  const setselectedCall = useCallStore((state) => state.setSelectedCall);

  const handleCloseInfo = () => {
    setselectedCall(null);
  };
  return (
    <div className="border-b border-black bg-zinc-700 rounded-tr-[10px] h-fit w-full py-2 items-center flex gap-2 justify-between px-4">
      <label className="text-2xl font-semibold">Call Info</label>

      <button
        className="cursor-pointer rounded-[10px] p-2"
        onClick={() => handleCloseInfo()}
      >
        <IoCloseCircle className="w-6 h-6" />
      </button>
    </div>
  );
};
