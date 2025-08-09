import { AppContext, AppProvider } from "@/context/context";
import React, { useContext, useRef } from "react";

const Verification = () => {
  const { handleChange, handleKeyDown, inputsRef } = useContext(AppContext);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-sm w-full bg-white p-8 rounded-3xl shadow-xl border border-gray-200">
        {/* Logo / Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center">
            <span className="text-blue-600 text-2xl font-bold">🔒</span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">
          Verify Your Account
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Please enter the 6-digit code we emailed to you.
        </p>

        {/* Code Inputs */}
        <div className="flex gap-2 justify-center mb-8">
          {[...Array(6)].map((_, i) => (
            <input
              key={i}
              type="text"
              maxLength="1"
              ref={(el) => (inputsRef.current[i] = el)}
              onChange={(e) => handleChange(e, i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              className="w-12 h-12 rounded-xl border border-gray-300 text-center text-lg font-semibold focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition"
            />
          ))}
        </div>

        {/* Verify Button */}
        <button className="w-full py-3 rounded-xl font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-all duration-200">
          Verify Code
        </button>

        {/* Resend Option */}
        <p className="text-sm text-center text-gray-500 mt-6">
          Didn’t get the code?{" "}
          <button className="text-blue-600 hover:underline font-medium">
            Resend
          </button>
        </p>
      </div>
    </div>
  );
};

export default Verification;
