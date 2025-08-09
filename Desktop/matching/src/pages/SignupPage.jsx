import React, { useContext } from "react";
import {
  FaEnvelope,
  FaLock,
  FaRegEye,
  FaRegEyeSlash,
  FaUser,
} from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import { AppContext } from "@/context/context";

const SignupPage = () => {
  const {
    firstName,
    setFirstName,
    lastName,
    setLastName,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    ruleStates,
    passwordRules,
    signup,
    isPasswordValid,
    showPassword,
    setShowPassword,
    showConfirmPassword,
    setShowConfirmPassword,
    error, // Add for error feedback
    SetError, // Add for error handling
  } = useContext(AppContext);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-200 via-purple-100 to-pink-200 flex items-center justify-center px-4">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          signup({ email, password, firstName, lastName, confirmPassword });
        }}
        className="w-full max-w-lg bg-white/40 backdrop-blur-lg border border-white/30 rounded-3xl shadow-2xl p-8 space-y-6 transition-all duration-300 hover:scale-[1.01]"
      >
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            Create Your Account
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            Join us and get started today.
          </p>
        </div>

        {/* Name Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
            />
          </div>
          <div className="relative">
            <FaUser className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
            />
          </div>
        </div>

        {/* Email */}
        <div className="relative">
          <FaEnvelope className="absolute left-3 top-3 text-gray-400 text-lg" />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
          />
        </div>

        {/* Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
          <div
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl cursor-pointer"
          >
            {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
          </div>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm"
          />
        </div>

        {/* Confirm Password */}
        <div className="relative">
          <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
          <div
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl cursor-pointer"
          >
            {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
          </div>
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className={`w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm ${
              error ? "border-red-500" : ""
            }`}
          />
          {error ? (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          ) : (
            <p className="text-gray-500 text-sm mt-2">
              Please enter a valid password.
            </p>
          )}
        </div>

        {/* Password Rules */}
        <div className="mt-4 space-y-3">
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

        {/* Submit Button */}
        <button
          type="submit"
          disabled={
            !email ||
            !firstName ||
            !lastName ||
            !password ||
            !confirmPassword ||
            !isPasswordValid
          }
          className={`w-full py-3 rounded-xl font-semibold transition duration-200 shadow-lg ${
            !email ||
            !firstName ||
            !lastName ||
            !password ||
            !confirmPassword ||
            !isPasswordValid
              ? "bg-indigo-300 cursor-not-allowed text-gray-200"
              : "bg-indigo-600 hover:bg-indigo-700 text-white"
          }`}
        >
          Sign Up
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <a href="#" className="text-indigo-600 hover:underline font-medium">
            Sign In
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignupPage;
