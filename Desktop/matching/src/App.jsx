import React from "react";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "./context/context";

import "./globals.css";
import ForgotPassword from "./pages/ForgotPassword";
import Login from "./pages/Login";
import SignupDetail from "./pages/SignupDetail";
import SignupPage from "./pages/SignupPage";
import Verification from "./pages/Verification";

const App = () => {
  return (
    <AppProvider>
      <div className="flex flex-col">
        <Toaster position="top-center" reverseOrder={false} />
        <Login />
        <ForgotPassword />
        <SignupDetail />
        <SignupPage />
        <Verification />
      </div>
    </AppProvider>
  );
};

export default App;
