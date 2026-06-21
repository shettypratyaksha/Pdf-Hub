import { motion } from "framer-motion";
import { ArrowRight, Zap, Scissors, Lock, RotateCw, Droplet, FileText } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Tool {
  id: string;
  name: string;
  description: string;
  icon: typeof Zap;
  route: string;
  comingSoon?: boolean;
}

const tools: Tool[] = [
  {
    id: "compress",
    name: "Compress PDF",
    description: "Reduce file size without losing quality",
    icon: Zap,
    route: "/compress-pdf",
  },
  {
    id: "split",
    name: "Split PDF",
    description: "Extract pages and split PDFs easily",
    icon: Scissors,
    route: "/split-pdf",
  },
  {
    id: "protect",
    name: "Protect PDF",
    description: "Add password protection",
    icon: Lock,
    route: "/protect-pdf",
    comingSoon: true,
  },
  {
    id: "rotate",
    name: "Rotate PDF",
    description: "Rotate pages in any direction",
    icon: RotateCw,
    route: "/rotate-pdf",
    comingSoon: true,
  },
  {
    id: "watermark",
    name: "Add Watermark",
    description: "Add text or image watermarks",
    icon: Droplet,
    route: "/watermark-pdf",
    comingSoon: true,
  },
  {
    id: "convert",
    name: "PDF to Word",
    description: "Convert PDFs to editable documents",
    icon: FileText,
    route: "/pdf-to-word",
    comingSoon: true,
  },
];

export default function ContinueTools() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const ToolCard = ({ tool }: { tool: Tool }) => {
    const IconComponent = tool.icon;

    return (
      <motion.button
        variants={itemVariants}
        whileHover={!tool.comingSoon ? { y: -8 } : {}}
        whileTap={!tool.comingSoon ? { scale: 0.98 } : {}}
        onClick={() => {
          if (!tool.comingSoon) {
            navigate(tool.route);
          }
        }}
        disabled={tool.comingSoon}
        className={`
          group relative w-full text-left rounded-xl overflow-hidden
          transition-all duration-300
          ${
            tool.comingSoon
              ? "bg-gray-100 cursor-not-allowed opacity-60"
              : "bg-white hover:shadow-2xl shadow-lg cursor-pointer"
          }
        `}
      >
        <div className="p-5 md:p-6">
          {/* Header with Icon */}
          <div className="flex items-start justify-between mb-3">
            <motion.div
              whileHover={!tool.comingSoon ? { scale: 1.1, rotate: 10 } : {}}
              className={`
                rounded-lg p-3 transition-colors duration-200
                ${
                  tool.comingSoon
                    ? "bg-gray-200"
                    : "bg-red-100 group-hover:bg-red-200"
                }
              `}
            >
              <IconComponent
                className={`
                  w-6 h-6 transition-colors duration-200
                  ${
                    tool.comingSoon
                      ? "text-gray-400"
                      : "text-red-500 group-hover:text-red-600"
                  }
                `}
              />
            </motion.div>
            {!tool.comingSoon && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileHover={{ opacity: 1, x: 0 }}
                className="text-red-500 group-hover:text-red-600"
              >
                <ArrowRight className="w-5 h-5" />
              </motion.div>
            )}
            {tool.comingSoon && (
              <span className="text-xs font-semibold text-gray-400 bg-gray-200 px-2 py-1 rounded">
                Coming Soon
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="font-bold text-gray-900 mb-1 text-sm md:text-base">
            {tool.name}
          </h3>

          {/* Description */}
          <p
            className={`text-xs md:text-sm transition-colors duration-200 ${
              tool.comingSoon
                ? "text-gray-400"
                : "text-gray-600 group-hover:text-gray-700"
            }`}
          >
            {tool.description}
          </p>
        </div>

        {/* Hover Border */}
        {!tool.comingSoon && (
          <motion.div
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.3 }}
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-500 to-red-600 origin-left"
          />
        )}
      </motion.button>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.5 }}
      className="w-full mt-12 md:mt-16"
    >
      {/* Section Header */}
      <motion.div
        variants={itemVariants}
        initial="hidden"
        animate="visible"
        className="text-center mb-8 md:mb-10"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
          Continue with more tools
        </h2>
        <p className="text-gray-600">
          Explore our suite of PDF tools
        </p>
      </motion.div>

      {/* Tools Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
      >
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </motion.div>
    </motion.div>
  );
}
