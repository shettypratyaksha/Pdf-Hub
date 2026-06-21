import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

const navItems = [
  { label: "Merge PDF", path: "/merge-pdf" },
  { label: "Split PDF", path: "/split-pdf" },
  { label: "Compress PDF", path: "/compress-pdf" },
  { label: "Convert", path: "/pdf-to-word" },
  { label: "AI Tools", path: "/ai/chat" },
  { label: "Pricing", path: "/pricing" },
  { label: "Login", path: "/login" },
];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-50 w-full bg-white shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center space-x-2 cursor-pointer"
          >
            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">PDF</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PDFHub 2.0</span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
<Link key={item.label} to={item.path}>
  <motion.span
    whileHover={{ color: "#2563eb" }}
    className="text-gray-700 text-sm font-medium transition-colors cursor-pointer"
  >
    {item.label}
  </motion.span>
</Link>
            ))}
          </div>

          {/* Desktop Get Started Button */}
          <div className="hidden lg:flex">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium text-sm hover:shadow-lg transition-shadow"
            >
              Get Started
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? "auto" : 0 }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden border-t border-gray-100"
        >
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
<Link
  key={item.label}
  to={item.path}
  className="block text-gray-700 text-sm font-medium py-2 hover:text-blue-600"
>
  {item.label}
</Link>
            ))}
            <motion.button
              whileTap={{ scale: 0.95 }}
              className="w-full bg-linear-to-r from-blue-600 to-blue-700 text-white px-6 py-2 rounded-lg font-medium text-sm mt-4"
            >
              Get Started
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
