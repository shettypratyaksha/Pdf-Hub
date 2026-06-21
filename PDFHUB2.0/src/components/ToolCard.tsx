import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface ToolCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  path?: string;
}

export default function ToolCard({
  icon,
  title,
  description,
  color,
  path,
}: ToolCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      whileHover={{
        y: -8,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
      }}
      whileTap={{ scale: 0.98 }}
      onClick={() => {
        if (path) {
          navigate(path);
        }
      }}
      className="bg-white p-6 rounded-2xl border border-gray-200 hover:border-blue-300 transition-all cursor-pointer group"
    >
      <motion.div
        initial={{ rotate: 0 }}
        whileHover={{ rotate: 10 }}
        className={`w-12 h-12 ${color} rounded-lg flex items-center justify-center mb-4 text-white text-xl`}
      >
        {icon}
      </motion.div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">
        {title}
      </h3>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {description}
      </p>

      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2 text-blue-600 font-medium text-sm group-hover:gap-3 transition-all"
      >
        Try Now
        <ArrowRight size={16} />
      </motion.div>
    </motion.div>
  );
}