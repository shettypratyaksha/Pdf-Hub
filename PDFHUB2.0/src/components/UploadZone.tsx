import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileText } from "lucide-react";

interface UploadZoneProps {
  onFilesAdded: (files: File[]) => void;
  isLoading?: boolean;
}

export default function UploadZone({ onFilesAdded, isLoading = false }: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files).filter(
      (file) => file.type === "application/pdf"
    );

    if (files.length > 0) {
      onFilesAdded(files);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      onFilesAdded(files);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto px-4"
    >
      {/* Title Section */}
      <div className="text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-5xl md:text-6xl font-bold text-gray-900 mb-3"
        >
          Merge PDF Files
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-lg md:text-xl text-gray-600"
        >
          Combine PDFs in the order you want with our powerful PDF merger.
        </motion.p>
      </div>

      {/* Upload Zone */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className={`
          relative rounded-2xl border-2 border-dashed transition-all duration-300 p-12
          ${
            isDragging
              ? "border-red-500 bg-red-50 scale-105"
              : "border-gray-300 bg-gray-50 hover:border-red-400"
          }
        `}
      >
        <div className="flex flex-col items-center justify-center">
          {/* Icon */}
          <motion.div
            animate={isDragging ? { scale: 1.1, y: -5 } : { scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 10 }}
            className="mb-4"
          >
              <div className="bg-red-100 rounded-full p-4">
              <Upload className="w-8 h-8 text-red-500" />
            </div>
          </motion.div>

          {/* Primary Button */}
          <label
            className={`
              inline-block mb-4 px-8 py-3 rounded-lg font-semibold
              transition-all duration-200 cursor-pointer
              ${
                isLoading
                  ? "bg-gray-400 text-gray-700 cursor-not-allowed"
                  : "bg-red-500 hover:bg-red-600 text-white shadow-lg hover:shadow-xl transform hover:scale-105"
              }
            `}
          >
            {isLoading ? "Processing..." : "Select PDF Files"}
            <input
              type="file"
              multiple
              accept=".pdf"
              hidden
              onChange={handleFileInputChange}
              disabled={isLoading}
            />
          </label>

          {/* Divider Text */}
          <p className="text-gray-500 text-sm mb-4">or</p>

          {/* Drag and Drop Text */}
          <p className="text-gray-600 text-center">
            drop PDFs here
          </p>

          {/* Support Info */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
            {[
              { icon: FileText, label: "Multiple PDFs" },
              { icon: Upload, label: "Drag & Drop" },
              { icon: FileText, label: "Mobile Ready" },
              { icon: Upload, label: "Desktop Ready" },
            ].map((item, index) => {
              const IconComponent = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.05, duration: 0.3 }}
                  className="flex flex-col items-center gap-2"
                >
                  <IconComponent className="w-5 h-5 text-gray-400" />
                  <span className="text-xs text-gray-500 text-center">
                    {item.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
