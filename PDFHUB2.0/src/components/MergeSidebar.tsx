import { motion } from "framer-motion";
import { FileText, Package, Zap } from "lucide-react";
import { estimateMergedSize } from "../services/pdfService";

interface MergeSidebarProps {
  fileCount: number;
  totalPages: number;
  totalSizeBytes: number;
  onMerge: () => void;
  isLoading: boolean;
  isMobile?: boolean;
}

export default function MergeSidebar({
  fileCount,
  totalPages,
  totalSizeBytes,
  onMerge,
  isLoading,
  isMobile = false,
}: MergeSidebarProps) {
  const estimatedSize = estimateMergedSize(totalSizeBytes);
  const isDisabled = fileCount < 2 || isLoading;

  const containerVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const StatCard = ({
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
      className="bg-gray-50 rounded-lg p-4 text-center"
    >
      <div className="flex items-center justify-center mb-2 mx-auto">
        <Icon className="w-5 h-5 text-red-500" />
      </div>
      <p className="text-xs text-gray-600 mb-1">{label}</p>
      <p className="text-lg md:text-xl font-bold text-gray-900">
        {value}
      </p>
    </motion.div>
  );

  if (isMobile) {
    // Mobile version - horizontal layout above button
    return (
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full mt-8"
      >
        {/* Stats Grid */}
        <motion.div className="grid grid-cols-3 gap-3 mb-6">
          <StatCard icon={FileText} label="Files" value={fileCount} />
          <StatCard icon={FileText} label="Pages" value={totalPages} />
          <StatCard icon={Package} label="Size" value={estimatedSize} />
        </motion.div>

        {/* Merge Button */}
        <motion.button
          variants={itemVariants}
          whileHover={!isDisabled ? { scale: 1.02 } : {}}
          whileTap={!isDisabled ? { scale: 0.98 } : {}}
          onClick={onMerge}
          disabled={isDisabled}
          className={`
            w-full py-4 rounded-lg font-bold text-lg transition-all duration-300
            flex items-center justify-center gap-2
            ${
              isDisabled
                ? "bg-gray-300 dark:bg-gray-600 text-gray-500 dark:text-gray-400 cursor-not-allowed"
                : "bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-2xl"
            }
          `}
        >
          {isLoading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              Merging...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Merge PDF
            </>
          )}
        </motion.button>

        {fileCount < 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs text-center text-gray-500 dark:text-gray-400 mt-3"
          >
            Add at least 2 PDFs to merge
          </motion.p>
        )}
      </motion.div>
    );
  }

  // Desktop version - sticky sidebar
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="sticky top-8 bg-white rounded-2xl shadow-xl p-6 h-fit"
    >
      <motion.h2
        variants={itemVariants}
        className="text-xl font-bold text-gray-900 mb-4"
      >
        Merge Summary
      </motion.h2>

      {/* Stats Grid */}
      <motion.div className="space-y-3 mb-6">
        <StatCard icon={FileText} label="Total Files" value={fileCount} />
        <StatCard icon={FileText} label="Total Pages" value={totalPages} />
        <StatCard icon={Package} label="Est. Output Size" value={estimatedSize} />
      </motion.div>

      {/* Divider */}
      <motion.div
        variants={itemVariants}
        className="h-px bg-gray-200 mb-6"
      />

      {/* Merge Button */}
      <motion.button
        variants={itemVariants}
        whileHover={!isDisabled ? { scale: 1.05 } : {}}
        whileTap={!isDisabled ? { scale: 0.95 } : {}}
        onClick={onMerge}
        disabled={isDisabled}
        className={`
          w-full py-3 rounded-lg font-bold text-base transition-all duration-300
          flex items-center justify-center gap-2
          ${
            isDisabled
              ? "bg-gray-300 text-gray-500 cursor-not-allowed"
              : "bg-red-500 hover:bg-red-600 active:bg-red-700 text-white shadow-lg hover:shadow-xl"
          }
        `}
      >
        {isLoading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
            />
            Merging...
          </>
        ) : (
          <>
            <Zap className="w-5 h-5" />
            Merge PDF
          </>
        )}
      </motion.button>

      {/* Helper Text */}
      {fileCount < 2 && (
        <motion.p
          variants={itemVariants}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-center text-gray-500 mt-4"
        >
          Add at least 2 PDFs to start merging
        </motion.p>
      )}
    </motion.div>
  );
}
