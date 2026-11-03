import React from "react";
import Registration from "../../components/Registration";
import Login from "../../components/Login";
import logo from "../../assets/logo1.png";

export const LandingPage: React.FC = () => {
  return (
    <div className="w-full h-full flex justify-center gap-4 flex-col items-center bg-zinc-700 p-4 overflow-y-auto">
      <div className="flex flex-col items-center justify-center gap-1 h-fit">
        <div className="flex items-center justify-center gap-2">
          <img src={logo} alt="logo" className="h-16" />
          <label className="font-[Tangerine] font-extrabold text-5xl">
            Codex Chat
          </label>
        </div>
        <p className="text-zinc-400 text-sm">Connect and chat in real time.</p>
      </div>

      <div className="flex flex-col md:flex-row p-4 gap-4 justify-around items-stretch md:items-center w-full md:w-3/4 bg-zinc-800 shadow-xl shadow-zinc-600 rounded-[10px]">
        <Registration />
        <Login />
      </div>
    </div>
  );
};
