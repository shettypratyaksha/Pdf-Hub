import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  LogOut,
  User,
  Settings,
  FileText,
  Zap,
  Clock,
  Star,
  Plus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/authService";

interface User {
  id: string;
  email: string;
  fullName: string;
  avatar?: string;
  createdAt: string;
}

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate("/login");
      return;
    }
    setUser(currentUser);
    setIsLoading(false);
  }, [navigate]);

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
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
      transition: { duration: 0.5 },
    },
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white shadow-md sticky top-0 z-50"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
              onClick={() => navigate("/")}
            >
              <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">PDF</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                PDFHub 2.0
              </span>
            </motion.div>

            {/* User Menu */}
            <div className="flex items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Settings size={20} className="text-gray-600" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {user?.avatar && (
                  <img
                    src={user.avatar}
                    alt={user.fullName}
                    className="w-8 h-8 rounded-full"
                  />
                )}
                <span className="hidden sm:inline text-sm font-medium text-gray-700">
                  {user?.fullName}
                </span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium text-sm"
              >
                <LogOut size={18} />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <motion.main
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Welcome back, {user?.fullName}! 👋
          </h1>
          <p className="text-lg text-gray-600">
            Let's get started with your PDF tools and AI features
          </p>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {[
            { icon: FileText, label: "Documents", value: "12", color: "bg-blue-100" },
            { icon: Zap, label: "AI Operations", value: "24", color: "bg-green-100" },
            { icon: Clock, label: "Processing Time", value: "2.5s", color: "bg-orange-100" },
            { icon: Star, label: "Favorites", value: "8", color: "bg-purple-100" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                <stat.icon className="text-gray-700" size={24} />
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quick Access */}
        <motion.div variants={itemVariants} className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Quick Access</h2>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus size={18} />
              New Project
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🔗",
                title: "Merge PDF",
                desc: "Combine multiple PDFs",
                path: "/merge-pdf",
              },
              {
                icon: "✂️",
                title: "Split PDF",
                desc: "Extract specific pages",
                path: "/split-pdf",
              },
              {
                icon: "💬",
                title: "Chat with PDF",
                desc: "Ask questions about documents",
                path: "/ai/chat",
              },
              {
                icon: "📝",
                title: "Summarize",
                desc: "Get document summaries",
                path: "/ai/summarize-documents",
              },
              {
                icon: "📊",
                title: "Analyze",
                desc: "Extract insights and data",
                path: "/ai/research-paper-insights",
              },
              {
                icon: "⚡",
                title: "Convert",
                desc: "Convert PDFs to other formats",
                path: "/pdf-to-word",
              },
            ].map((tool, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.1)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(tool.path)}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:border-blue-300 cursor-pointer transition-all"
              >
                <div className="text-4xl mb-4">{tool.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  {tool.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">{tool.desc}</p>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="text-blue-600 font-medium text-sm flex items-center gap-2"
                >
                  Get Started →
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Recent Activity
          </h2>

          <div className="space-y-4">
            {[
              {
                action: "Merged 3 PDF files",
                time: "2 hours ago",
                icon: "🔗",
              },
              {
                action: "Summarized research paper",
                time: "5 hours ago",
                icon: "📝",
              },
              {
                action: "Chatted with PDF document",
                time: "1 day ago",
                icon: "💬",
              },
              {
                action: "Extracted data from contract",
                time: "2 days ago",
                icon: "📄",
              },
            ].map((activity, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="text-2xl">{activity.icon}</div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.action}</p>
                  <p className="text-gray-500 text-sm">{activity.time}</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  className="text-blue-600 font-medium text-sm hover:text-blue-700"
                >
                  View →
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.main>
    </div>
  );
};

export default Dashboard;
