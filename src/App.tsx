import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import { Home } from "./pages/Home/Home";
import { useGlobalStore } from "./utils/GlobalStore";
import { LandingPage } from "./pages/AuthPage/LandingPage";
import { getAuthToken, clearSession } from "./utils/currentUser";
import UnauthorizedHandler from "./utils/unauthorizedHandler";

const App: React.FC = () => {
  const [token, setToken] = useState<boolean>(false);

  const { isLoginSuccess, setIsLoginSuccess } = useGlobalStore();

  useEffect(() => {
    setToken(!!getAuthToken());
  }, [isLoginSuccess]);

  useEffect(() => {
    UnauthorizedHandler.setHandler(() => {
      clearSession();
      setIsLoginSuccess(false);
    });
  }, [isLoginSuccess]);

  return (
    <div className="w-screen h-screen text-white">
      <Router>
        <Routes>
          <Route path="/" element={token ? <Home /> : <LandingPage />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
