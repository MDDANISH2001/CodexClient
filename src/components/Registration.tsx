import { useUserRegister } from "../apis/hooks/authApiHooks";
import React, { useState } from "react";
import { ImSpinner10 } from "react-icons/im";

const Registration: React.FC = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  const { mutate: registerUser, isPending } = useUserRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      alert("Please fill in all fields");
      return;
    }

    const formData = { username, email, password };
    console.log("Registration Data:", formData);
    registerUser(
      { email, username, password, phone },
      {
        onSuccess: (data) => {
          console.log("Registration successful", data);
        },
        onError: (err) => {
          console.error("Registration failed", err);
        },
      }
    );

    setUserName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="p-6 bg-zinc-700 rounded flex flex-col mx-4 w-1/2">
      <h1 className="text-xl font-semibold mb-4">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Your Name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="phone"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your Phone Number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-blue-200"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>

        <button
          type="submit"
          className="w-full py-2 flex justify-center bg-blue-600 text-white font-medium rounded hover:bg-blue-700 focus:outline-none focus:ring focus:ring-blue-300"
        >
          {isPending ? (
            <ImSpinner10 className="animate-spin w-6 h-6" />
          ) : (
            "Register"
          )}
        </button>
      </form>
    </div>
  );
};

export default Registration;
