import React from "react";
import Registration from "../../components/Registration";
import Login from "../../components/Login";
import logo from "../../assets/logo1.png";

export const LandingPage: React.FC = () => {
  return (
    <div className="border-4 border-red-600 w-full h-full flex justify-center gap-4 flex-col items-center bg-zinc-700">
      <div className="flex items-center justify-center gap-2 h-fit">
        <img src={logo} alt="logo" className="h-16" />
        <label className="font-[Tangerine] font-extrabold text-5xl">
          Codex Chat
        </label>
      </div>

      <div className="flex p-4 gap-4 justify-around items-center w-3/4 bg-zinc-800 shadow-xl shadow-zinc-600 rounded-[10px]">
        <Registration />
        <Login />
      </div>
    </div>
  );
};
