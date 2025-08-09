import React, { useContext } from "react";
import { FaLock, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import { AppContext } from "@/context/context";

const ForgotPassword = () => {
  const {
    ShowForgotPassword,
    setShowForgotPassword,
    ShowForgotPasswordOne,
    setShowForgotPasswordOne,
    ForgotPassword,
    SetForgotPassword,
    ForgotPasswordOne,
    SetForgotPasswordOne,
    handleSubmit,
    error,
    setError,
    ruleStates,
    passwordRules,
    isPasswordValid, // Use from context
  } = useContext(AppContext);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500 text-center mb-8">
          Enter your new password below
        </p>

        {/* New Password */}
        <div className="relative mb-4">
          <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
          <div
            onClick={() => setShowForgotPassword(!ShowForgotPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl cursor-pointer"
          >
            {ShowForgotPassword ? <FaRegEyeSlash /> : <FaRegEye />}
          </div>
          <input
            type={ShowForgotPassword ? "text" : "password"}
            placeholder="New Password"
            value={ForgotPassword}
            onChange={(e) => SetForgotPassword(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {error ? (
          <p className="text-red-500 text-sm mb-4">{error}</p>
        ) : (
          <p className="text-gray-500 text-sm mb-4">
            Please enter a valid password.
          </p>
        )}

        {/* Confirm Password */}
        <div className="relative mt-3 mb-6">
          <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
          <div
            onClick={() => setShowForgotPasswordOne(!ShowForgotPasswordOne)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl cursor-pointer"
          >
            {ShowForgotPasswordOne ? <FaRegEyeSlash /> : <FaRegEye />}
          </div>
          <input
            type={ShowForgotPasswordOne ? "text" : "password"}
            placeholder="Confirm Password"
            value={ForgotPasswordOne}
            onChange={(e) => SetForgotPasswordOne(e.target.value)}
            className={`w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              error ? "border-red-500" : ""
            }`}
          />
        </div>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

        {/* Password Rules */}
        <div className="mt-4 space-y-3 mb-5">
          {passwordRules &&
            ruleStates &&
            passwordRules.map((rule) => (
              <div key={rule.key} className="flex items-center gap-2">
                <span
                  className={`flex items-center justify-center w-5 h-5 rounded-full border ${
                    ruleStates[rule.key]
                      ? "bg-green-500 border-green-500 text-white"
                      : "border-gray-400 bg-white text-gray-400"
                  } transition-colors duration-200`}
                >
                  <IoMdCheckmark size={12} />
                </span>
                <p
                  className={`text-sm transition-colors duration-200 ${
                    ruleStates[rule.key]
                      ? "line-through text-green-600"
                      : "text-gray-800"
                  }`}
                >
                  {rule.label}
                </p>
              </div>
            ))}
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={!ForgotPassword || !ForgotPasswordOne || !isPasswordValid}
          className={`w-full py-2 rounded-lg font-semibold transition ${
            !ForgotPassword || !ForgotPasswordOne || !isPasswordValid
              ? "bg-blue-100 cursor-not-allowed text-gray-500"
              : "bg-blue-500 hover:bg-blue-600 text-white"
          }`}
        >
          Update Password
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
