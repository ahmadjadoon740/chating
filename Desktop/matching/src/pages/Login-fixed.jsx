import React, { useContext } from "react";
import { FaLongArrowAltRight, FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { MdOutlineEmail, MdLockOutline } from "react-icons/md";
import { AppContext } from "@/context/context";
import { toast } from "react-hot-toast";

const LoginFixed = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    isPasswordValid,
    setShowPassword,
    showPassword,
  } = useContext(AppContext);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields!", { duration: 3000 });
      return;
    }

    if (!isPasswordValid) {
      toast.error("Password does not meet requirements!", { duration: 3000 });
      return;
    }

    toast.success("Logged in successfully!", { duration: 3000 });
    console.log("Login details:", { email, password });

    // Clear fields after login
    setEmail("");
    setPassword("");
  };

  return (
    <div className="w-full min-h-screen flex justify-center items-center p-4">
      <div className="w-[40%] rounded-3xl overflow-hidden bg-white shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-300 to-purple-900 w-full p-8 text-center">
          <h1 className="text-5xl md:text-6xl text-white font-bold tracking-tight">
            Welcome Back
          </h1>
          <p className="text-white/90 mt-2 text-lg">
            Sign in to access your account
          </p>
        </div>

        {/* Form */}
        <div className="p-8 md:p-10 space-y-8">
          <form className="space-y-6" onSubmit={handleLogin}>
            {/* Email Input */}
            <div className="space-y-2 relative">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium"
              >
                Email
              </label>
              <div className="relative">
                <MdOutlineEmail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-5 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 focus:outline-none focus:shadow-lg transition duration-200"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-2 relative">
              <label
                htmlFor="password"
                className="block text-gray-700 font-medium"
              >
                Password
              </label>
              <div className="relative">
                <MdLockOutline className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl" />
                <div
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl cursor-pointer"
                >
                  {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-5 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-300 focus:outline-none focus:shadow-lg transition duration-200"
                />
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end mt-1">
                <a
                  href="#"
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  Forgot password?
                </a>
              </div>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-lg flex justify-center items-center gap-2 text-white font-semibold bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 transition-all duration-300 shadow-lg active:scale-95 transform hover:-translate-y-0.5"
              disabled={!isPasswordValid}
            >
              Sign In <FaLongArrowAltRight className="text-xl" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-white px-4 text-gray-400 text-sm font-medium">
                OR CONTINUE WITH
              </span>
            </div>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 border border-gray-200 rounded-lg px-4 py-3 hover:bg-gray-50 transition hover:border-gray-300">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-5 h-5"
              />
              <span className="text-gray-700 font-medium">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 border border-gray-200 rounded-lg px-4 py-3 hover:bg-gray-50 transition hover:border-gray-300">
              <img
                src="https://www.svgrepo.com/show/448234/linkedin.svg"
                alt="LinkedIn"
                className="w-5 h-5"
              />
              <span className="text-gray-700 font-medium">LinkedIn</span>
            </button>
          </div>

          {/* Sign Up Link */}
          <div className="text-center pt-2">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <a
                href="#"
                className="text-blue-600 hover:text-blue-700 font-semibold transition"
              >
                Sign up
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginFixed;
