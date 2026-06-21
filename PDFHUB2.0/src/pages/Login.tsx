import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, User, Github, Chrome } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

type AuthMode = "login" | "signup";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await authService.login(email, password);
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error || "Login failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = await authService.signup(
        fullName,
        email,
        password,
        confirmPassword
      );
      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error || "Signup failed");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialLogin = async (provider: "google" | "github") => {
    setError(null);
    setIsLoading(true);

    try {
      const result =
        provider === "google"
          ? await authService.loginWithGoogle()
          : await authService.loginWithGitHub();

      if (result.success) {
        navigate("/dashboard");
      } else {
        setError(result.error || `${provider} login failed`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full max-w-7xl"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Side - Benefits Section */}
          <motion.div variants={itemVariants} className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
                Welcome Back
              </h1>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed">
                Sign in to access your PDF tools, AI features, and saved
                documents.
              </p>

              {/* Benefits */}
              <div className="space-y-6">
                {[
                  {
                    icon: "🔒",
                    title: "Secure Cloud Storage",
                    desc: "Your documents are encrypted and safe",
                  },
                  {
                    icon: "🤖",
                    title: "AI-Powered PDF Tools",
                    desc: "Summarize, analyze, and extract with AI",
                  },
                  {
                    icon: "⚡",
                    title: "Fast Processing",
                    desc: "Process documents in seconds, not minutes",
                  },
                ].map((benefit, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex gap-4 p-4 rounded-lg bg-white/50 border border-blue-100 hover:border-blue-300 transition-colors"
                  >
                    <div className="text-3xl">{benefit.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{benefit.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Floating PDF Graphics */}
              <motion.div
                className="mt-12 relative h-40"
                animate={{
                  y: [0, 20, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <div className="absolute top-0 left-0 w-32 h-40 bg-blue-100 rounded-xl opacity-30"></div>
                <div className="absolute bottom-0 right-0 w-40 h-32 bg-blue-50 rounded-xl opacity-40"></div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Right Side - Auth Card */}
          <motion.div
            variants={cardVariants}
            className="w-full max-w-md mx-auto lg:mx-0"
          >
            <motion.div
              className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100"
              whileHover={{ boxShadow: "0 20px 60px rgba(0,0,0,0.1)" }}
            >
              {/* Header */}
              <motion.div variants={itemVariants} className="mb-8 text-center">
                <div className="flex justify-center mb-4">
                  <div className="w-12 h-12 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">PDF</span>
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {mode === "login" ? "Welcome Back" : "Create Account"}
                </h2>
                <p className="text-gray-600">
                  {mode === "login"
                    ? "Sign in to your PDFHub account"
                    : "Join PDFHub today"}
                </p>
              </motion.div>

              {/* Error Message */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
                >
                  {error}
                </motion.div>
              )}

              {/* Form */}
              <form
                onSubmit={mode === "login" ? handleLogin : handleSignup}
                className="space-y-5"
              >
                {/* Full Name (Signup only) */}
                {mode === "signup" && (
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <motion.div
                      className="relative"
                      whileFocus={{ scale: 1.02 }}
                    >
                      <User className="absolute left-3 top-3 text-gray-400" size={20} />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                      />
                    </motion.div>
                  </motion.div>
                )}

                {/* Email */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <motion.div
                    className="relative"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <Mail className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                    />
                  </motion.div>
                </motion.div>

                {/* Password */}
                <motion.div variants={itemVariants}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Password
                  </label>
                  <motion.div
                    className="relative"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                    />
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                    >
                      {showPassword ? (
                        <EyeOff size={20} />
                      ) : (
                        <Eye size={20} />
                      )}
                    </motion.button>
                  </motion.div>
                </motion.div>

                {/* Confirm Password (Signup only) */}
                {mode === "signup" && (
                  <motion.div variants={itemVariants}>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <motion.div
                      className="relative"
                      whileFocus={{ scale: 1.02 }}
                    >
                      <Lock className="absolute left-3 top-3 text-gray-400" size={20} />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400"
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={20} />
                        ) : (
                          <Eye size={20} />
                        )}
                      </motion.button>
                    </motion.div>
                  </motion.div>
                )}

                {/* Remember Me / Forgot Password (Login only) */}
                {mode === "login" && (
                  <motion.div
                    variants={itemVariants}
                    className="flex items-center justify-between"
                  >
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-600">
                        Remember me
                      </span>
                    </label>
                    <motion.a
                      whileHover={{ color: "#2563eb" }}
                      href="#"
                      className="text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      Forgot password?
                    </motion.a>
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  variants={itemVariants}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 bg-linear-to-r from-blue-600 to-blue-700 text-white font-semibold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {mode === "login" ? "Signing in..." : "Creating account..."}
                    </>
                  ) : (
                    <>{mode === "login" ? "Sign In" : "Create Account"}</>
                  )}
                </motion.button>
              </form>

              {/* Divider */}
              <motion.div variants={itemVariants} className="my-6 flex items-center gap-4">
                <div className="flex-1 h-px bg-gray-200"></div>
                <span className="text-sm text-gray-500">OR</span>
                <div className="flex-1 h-px bg-gray-200"></div>
              </motion.div>

              {/* Social Login */}
              <motion.div
                variants={itemVariants}
                className="space-y-3"
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialLogin("google")}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <Chrome size={20} className="text-blue-600" />
                  <span className="text-gray-700 font-medium">
                    Continue with Google
                  </span>
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleSocialLogin("github")}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center gap-3 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
                >
                  <Github size={20} />
                  <span className="text-gray-700 font-medium">
                    Continue with GitHub
                  </span>
                </motion.button>
              </motion.div>

              {/* Toggle Mode */}
              <motion.div variants={itemVariants} className="mt-6 text-center">
                <p className="text-gray-600 text-sm">
                  {mode === "login"
                    ? "Don't have an account? "
                    : "Already have an account? "}
                  <motion.button
                    whileHover={{ color: "#2563eb", scale: 1.05 }}
                    type="button"
                    onClick={() => {
                      setMode(mode === "login" ? "signup" : "login");
                      setError(null);
                      setEmail("");
                      setPassword("");
                      setFullName("");
                      setConfirmPassword("");
                    }}
                    className="text-blue-600 font-semibold transition-colors cursor-pointer"
                  >
                    {mode === "login" ? "Sign Up" : "Sign In"}
                  </motion.button>
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
