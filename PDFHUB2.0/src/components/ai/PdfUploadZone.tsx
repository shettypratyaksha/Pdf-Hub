import React, { useRef, useState } from "react";
import { Upload, Cloud, HardDrive } from "lucide-react";
import { motion } from "framer-motion";

interface PdfUploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

export const PdfUploadZone: React.FC<PdfUploadZoneProps> = ({
  onFileSelect,
  disabled = false,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type === "application/pdf") {
      onFileSelect(files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files;
    if (files && files.length > 0) {
      onFileSelect(files[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
          isDragging
            ? "border-blue-500 bg-blue-50"
            : "border-gray-300 bg-gray-50 hover:border-gray-400"
        } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          onChange={handleFileSelect}
          className="hidden"
          disabled={disabled}
        />

        <motion.div
          animate={isDragging ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          <Upload
            className={`w-16 h-16 mx-auto mb-4 ${
              isDragging ? "text-blue-500" : "text-gray-400"
            }`}
          />
        </motion.div>

        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {isDragging ? "Drop your PDF here" : "Drag and drop your PDF"}
        </h3>
        <p className="text-gray-600 mb-6">or click to browse your computer</p>

        <div className="flex gap-3 justify-center flex-wrap">
          <button
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Cloud size={18} />
            Google Drive
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            <Cloud size={18} />
            Dropbox
          </button>
          <button
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              fileInputRef.current?.click();
            }}
          >
            <HardDrive size={18} />
            Local File
          </button>
        </div>
      </div>
    </motion.div>
  );
};
