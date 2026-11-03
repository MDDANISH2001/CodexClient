import { useUserRegister } from "../apis/hooks/authApiHooks";
import React, { useState } from "react";
import { ImSpinner10 } from "react-icons/im";

const Registration: React.FC = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState("");
  const [formSuccess, setFormSuccess] = useState("");

  const { mutate: registerUser, isPending } = useUserRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setFormSuccess("");

    if (!username || !email || !password) {
      setFormError("Please fill in all fields");
      return;
    }

    registerUser(
      { email, username, password, ...(phone ? { phone } : {}) },
      {
        onSuccess: () => {
          setFormSuccess("Registered successfully! You can now log in.");
          setUserName("");
          setEmail("");
          setPassword("");
          setPhone("");
        },
        onError: (err: any) => {
          setFormError(err?.message || "Registration failed. Please try again.");
        },
      }
    );
  };

  return (
    <div className="p-6 bg-zinc-700 rounded flex flex-col mx-0 md:mx-4 w-full md:w-1/2">
      <h1 className="text-xl font-semibold mb-4">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Name</label>
          <input
            type="text"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={username}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Your Name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            type="email"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="yourname@example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Phone Number</label>
          <input
            type="tel"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Your Phone Number"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Password</label>
          <input
            type="password"
            className="w-full bg-zinc-800 rounded px-3 py-2 focus:outline-none focus:ring focus:ring-brand"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
          />
        </div>

        {formError && <p className="text-red-500 text-sm">{formError}</p>}
        {formSuccess && <p className="text-green-500 text-sm">{formSuccess}</p>}

        <button
          type="submit"
          className="w-full py-2 flex justify-center bg-brand text-white font-medium rounded hover:bg-brand-dark focus:outline-none focus:ring focus:ring-brand"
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
