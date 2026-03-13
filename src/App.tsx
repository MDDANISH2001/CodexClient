import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css'
import { Home } from "./pages/Home/Home";
import { useGlobalStore } from "./utils/GlobalStore";
import { LandingPage } from "./pages/AuthPage/LandingPage";

const App: React.FC = () => {
  const [token, setToken] = useState<boolean>(false);

  const { isLoginSuccess } = useGlobalStore();
  const authToken = localStorage.getItem("codexLoginToken");
  
  useEffect(() => {
    setToken(!!authToken);
  }, [authToken, isLoginSuccess]);

  return (
    <div className="w-screen h-screen text-white">
      <Router>
        <Routes>
          {/* <Route path="/" element={token ? <Home /> : <LandingPage />} /> */}
          <Route path="/" element={<Home /> } />
          {/* <Route path="/" element={<Home />} /> */}
        </Routes>
      </Router>
    </div>
  );
}

export default App
