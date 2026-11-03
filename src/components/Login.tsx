import { useUserLogin } from "../apis/hooks/authApiHooks";
import { useGlobalStore } from "../utils/GlobalStore";
import React, { useState } from "react";
import { ImSpinner10 } from "react-icons/im";
import { ILoginResponse } from "../types/userAuth.types";
import { jwtDecode } from "jwt-decode";

const Login: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");
  const { setIsLoginSuccess } = useGlobalStore();

  const { mutate: loginUser, isPending } = useUserLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    if (!email || !password) {
      setFormError("Please enter both email and password.");
      return;
    }

    loginUser(
      { email, password },
      {
        onSuccess: (data: ILoginResponse) => {
          const decodedToken: any = jwtDecode(data.authToken);

          localStorage.setItem("codexLoginToken", JSON.stringify(data.authToken));
          localStorage.setItem("codexUserData", JSON.stringify(decodedToken));
          setIsLoginSuccess(true);
        },
        onError: (err: any) => {
          setFormError(err?.message || "Login failed. Please try again.");
        },
      }
    );

    setEmail("");
    setPassword("");
  };

  return (
    <div className="p-6 bg-zinc-800 rounded w-full md:w-1/2 flex flex-col mx-0 md:mx-4 justify-center">
      <h1 className="text-xl font-semibold mb-4">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full rounded-[5px] bg-zinc-700 px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full rounded-[5px] bg-zinc-700 px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Your Password"
          />
        </div>

        {formError && <p className="text-red-500 text-sm">{formError}</p>}

        <button
          type="submit"
          className="w-full flex justify-center py-2 rounded-[5px] bg-brand text-white font-medium hover:bg-brand-dark focus:outline-none focus:ring focus:ring-brand"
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
