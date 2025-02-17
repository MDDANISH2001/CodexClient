import { useUserLogin } from "../apis/hooks/authApiHooks";
import { useGlobalStore } from "../utils/GlobalStore";
import React, { useState } from "react";
import { ImSpinner10 } from "react-icons/im";
import { ILoginResponse } from "../types/userAuth.types";
import { jwtDecode } from "jwt-decode";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { setIsLoginSuccess } = useGlobalStore();

  const { mutate: loginUser, isPending } = useUserLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    const formData = { email, password };
    console.log("Login Data:", formData);
    loginUser(
      { email, password },
      {
        onSuccess: (data: ILoginResponse) => {
          const decodedToken: any = jwtDecode(data.authToken);
          const user = decodedToken;

          localStorage.setItem("codexLoginToken", JSON.stringify(data.authToken));
          localStorage.setItem("codexUserData", JSON.stringify(user));
          setIsLoginSuccess(true);
        },
        onError: (err) => {
          console.error("Login failed", err);
        },
      }
    );

    setEmail("");
    setPassword("");
  };

  return (
    <div className="p-6 bg-zinc-800 rounded w-1/2 flex flex-col mx-4 justify-center">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full rounded-[5px] bg-zinc-700 px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full rounded-[5px] bg-zinc-700 px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your Password"
          />
        </div>

        <button
          type="submit"
          className="w-full flex justify-center py-2 rounded-[5px] bg-blue-600 text-white font-medium hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
        >
          {isPending ? (
            <ImSpinner10 className="animate-spin w-6 h-6" />
          ) : (
            "Login"
          )}
        </button>
      </form>
    </div>
  );
};

export default Login;
