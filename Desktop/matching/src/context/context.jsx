import { createContext, useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Auth state
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  // Forgot password
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);
  const [ShowForgotPassword, setShowForgotPassword] = useState(false); // Fix initialization
  const [ShowForgotPasswordOne, setShowForgotPasswordOne] = useState(false);
  const [ForgotPassword, SetForgotPassword] = useState("");
  const [ForgotPasswordOne, SetForgotPasswordOne] = useState("");
  const [error, SetError] = useState("");

  // Password validation rules
  const passwordRules = [
    { key: "hasLength", regex: /.{8,}/, label: "At least 8 characters" },
    { key: "hasUpper", regex: /[A-Z]/, label: "At least 1 uppercase letter" },
    { key: "hasLower", regex: /[a-z]/, label: "At least 1 lowercase letter" },
    { key: "hasNumber", regex: /\d/, label: "At least 1 number" },
  ];

  const [ruleStates, setRuleStates] = useState({
    hasLength: false,
    hasUpper: false,
    hasLower: false,
    hasNumber: false,
  });

  const [isPasswordValid, setIsPasswordValid] = useState(false);

  // Validate password whenever password or ForgotPassword changes
  useEffect(() => {
    const inputToValidate = ForgotPassword || password;
    const rules = passwordRules.reduce((acc, rule) => {
      acc[rule.key] = rule.regex.test(inputToValidate);
      return acc;
    }, {});
    setRuleStates(rules);
    setIsPasswordValid(Object.values(rules).every(Boolean));
  }, [password, ForgotPassword]);

  // Verification input handling
  const inputsRef = useRef([]);

  const handleChange = (e, index) => {
    const value = e.target.value;
    if (value && index < inputsRef.current.length - 1) {
      inputsRef.current[index + 1].focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handleSubmit = () => {
    if (!isPasswordValid) {
      SetError("Password does not meet all requirements.");
      toast.error("Password does not meet all requirements.");
      setTimeout(() => SetError(""), 1500);
      return;
    }
    if (ForgotPassword !== ForgotPasswordOne) {
      SetError("Passwords do not match.");
      toast.error("Passwords do not match.");
      setTimeout(() => SetError(""), 1500);
      return;
    }
    SetError("");
    toast.success("Password updated successfully!");
    console.log("Password updated successfully!");
    // Add API call or further logic for password reset
  };

  // Validate email
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Passwords match check
  const passwordsMatch = password === confirmPassword && password !== "";

  // Reset form
  const resetForm = () => {
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setFirstName("");
    setLastName("");
    setSelectedRole(null);
  };

  // Login handler
  const login = async (email, password) => {
    if (email && password && isPasswordValid) {
      setUser({ email, firstName: "Demo", lastName: "User" });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  // Signup handler
  const signup = async ({
    email,
    password,
    firstName,
    lastName,
    confirmPassword,
  }) => {
    if (
      email &&
      password &&
      firstName &&
      lastName &&
      isValidEmail(email) &&
      passwordsMatch &&
      isPasswordValid
    ) {
      setUser({ email, firstName, lastName });
      setIsAuthenticated(true);
      resetForm();
      return true;
    }
    return false;
  };

  // Logout
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    resetForm();
  };

  const value = {
    user,
    isAuthenticated,
    selectedRole,
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    firstName,
    setFirstName,
    lastName,
    setLastName,
    showPassword,
    ruleStates,
    setRuleStates,
    isPasswordValid,
    isValidEmail,
    passwordsMatch,
    setShowPassword,
    setSelectedRole,
    login,
    signup,
    logout,
    resetForm,
    inputsRef,
    handleChange,
    handleKeyDown,
    ShowForgotPassword,
    setShowForgotPassword,
    ShowForgotPasswordOne,
    setShowForgotPasswordOne,
    ForgotPasswordOne,
    SetForgotPasswordOne,
    ForgotPassword,
    SetForgotPassword,
    handleSubmit,
    error,
    SetError,
    passwordRules, // Add to context
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
