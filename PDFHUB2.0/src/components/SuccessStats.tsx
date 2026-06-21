import { motion } from "framer-motion";
import { Download, FileText, File } from "lucide-react";

interface SuccessStatsProps {
  fileCount: number;
  totalPages: number;
  fileSize: string;
}

export default function SuccessStats({
  fileCount,
  totalPages,
  fileSize,
}: SuccessStatsProps) {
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const StatBox = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: typeof FileText;
    label: string;
    value: string | number;
  }) => (
    <motion.div
      variants={itemVariants}
      className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 text-center"
    >
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="flex justify-center mb-3"
      >
        <div className="bg-red-100 rounded-full p-3">
          <Icon className="w-6 h-6 text-red-500" />
        </div>
      </motion.div>
      <p className="text-sm text-gray-600 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900">
        {value}
      </p>
    </motion.div>
  );

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="w-full max-w-2xl mx-auto"
    >
      <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatBox icon={File} label="Merged Files" value={fileCount} />
        <StatBox icon={FileText} label="Total Pages" value={totalPages} />
        <StatBox icon={Download} label="File Size" value={fileSize} />
      </motion.div>

      {/* Download Info Box */}
      <motion.div
        variants={itemVariants}
        className="mt-6 bg-blue-50 border border-blue-200 rounded-xl p-4 text-center"
      >
        <p className="text-sm text-blue-700">
          💾 Your merged PDF is ready to download!
        </p>
      </motion.div>
    </motion.div>
  );
}
