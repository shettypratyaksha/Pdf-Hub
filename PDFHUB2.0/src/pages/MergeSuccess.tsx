import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Download, Home, Zap, CheckCircle } from "lucide-react";
import SuccessStats from "../components/SuccessStats";
import ContinueTools from "../components/ContinueTools";

interface MergeStats {
  fileCount: number;
  totalPages: number;
  outputSize: string;
}

export default function MergeSuccess() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<MergeStats>({
    fileCount: 0,
    totalPages: 0,
    outputSize: "0 KB",
  });

  useEffect(() => {
    // Auto download merged PDF
    const data = localStorage.getItem("mergedPdf");

    if (!data) {
      navigate("/merge-pdf");
      return;
    }

    // Get merge stats
    const mergeStats = localStorage.getItem("mergeStats");
    if (mergeStats) {
      const parsedStats = JSON.parse(mergeStats);
      setStats(parsedStats);
    }

    // Auto download
    const bytes = new Uint8Array(JSON.parse(data));
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "merged.pdf";
    a.click();

    // Cleanup
    setTimeout(() => URL.revokeObjectURL(url), 100);
  }, [navigate]);

  const handleDownloadAgain = () => {
    const data = localStorage.getItem("mergedPdf");
    if (!data) return;

    const bytes = new Uint8Array(JSON.parse(data));
    const blob = new Blob([bytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "merged.pdf";
    a.click();
    URL.revokeObjectURL(url);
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
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center mb-12"
        >
          {/* Success Icon */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center mb-6"
          >
            <motion.div
              animate={{ scale: [0, 1.2, 1] }}
              transition={{ duration: 0.6, type: "spring" }}
              className="bg-green-100 rounded-full p-6"
            >
              <CheckCircle className="w-12 h-12 text-green-500" />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-3"
          >
            PDFs have been merged successfully
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-gray-600 mb-8"
          >
            Your merged PDF has been automatically downloaded. You can download it again or
            merge more PDFs.
          </motion.p>

          {/* Stats */}
          <motion.div variants={itemVariants}>
            <SuccessStats
              fileCount={stats.fileCount}
              totalPages={stats.totalPages}
              fileSize={stats.outputSize}
            />
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center mt-10"
          >
            {/* Download Again Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadAgain}
              className="
                flex items-center justify-center gap-2 px-8 py-4 rounded-lg
                bg-red-500 hover:bg-red-600 text-white font-bold
                shadow-lg hover:shadow-xl transition-all duration-200
              "
            >
              <Download className="w-5 h-5" />
              Download Again
            </motion.button>

            {/* Merge More PDFs Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                localStorage.removeItem("mergedPdf");
                localStorage.removeItem("mergeStats");
                navigate("/merge-pdf");
              }}
              className="
                flex items-center justify-center gap-2 px-8 py-4 rounded-lg
                bg-blue-500 hover:bg-blue-600 text-white font-bold
                shadow-lg hover:shadow-xl transition-all duration-200
              "
            >
              <Zap className="w-5 h-5" />
              Merge More PDFs
            </motion.button>

            {/* Return Home Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                localStorage.removeItem("mergedPdf");
                localStorage.removeItem("mergeStats");
                navigate("/");
              }}
              className="
                flex items-center justify-center gap-2 px-8 py-4 rounded-lg
                bg-gray-200 hover:bg-gray-300
                text-gray-900 font-bold
                shadow-lg hover:shadow-xl transition-all duration-200
              "
            >
              <Home className="w-5 h-5" />
              Return Home
            </motion.button>
          </motion.div>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="h-px bg-gray-200 my-12"
          />
        </motion.div>

        {/* Continue with more tools section */}
        <ContinueTools />
      </div>
    </div>
  );
}