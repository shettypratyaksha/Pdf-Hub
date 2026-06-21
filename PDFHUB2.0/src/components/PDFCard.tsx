import { motion } from "framer-motion";
import { Trash2, FileText } from "lucide-react";
import { usePdfPreview } from "../hooks/usePdfPreview";
import { getFileInfo } from "../services/pdfService";
import { useState, useEffect } from "react";

interface PDFCardProps {
  file: File;
  index: number;
  onRemove: () => void;
  isDragging?: boolean;
}

export default function PDFCard({ file, index, onRemove, isDragging = false }: PDFCardProps) {
  const { thumbnail, pageCount, loading } = usePdfPreview(file);
  const [fileSize, setFileSize] = useState<string>("");

  useEffect(() => {
    getFileInfo(file).then((info) => setFileSize(info.size));
  }, [file]);

  const fileName = file.name.length > 20 ? file.name.substring(0, 20) + "..." : file.name;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className={`
        group relative rounded-xl overflow-hidden bg-white 
        shadow-lg hover:shadow-2xl transition-all duration-300
        ${isDragging ? "opacity-50 scale-95" : ""}
      `}
      whileHover={{ y: -4 }}
    >
      {/* Order Badge */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", delay: 0.1 }}
        className="absolute top-3 left-3 z-10 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold text-sm shadow-lg"
      >
        {index + 1}
      </motion.div>

      {/* Remove Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRemove}
        className="absolute top-3 right-3 z-10 bg-red-500 hover:bg-red-600 text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg"
        title="Remove PDF"
      >
        <Trash2 className="w-5 h-5" />
      </motion.button>

      {/* Thumbnail Container */}
      <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 w-full h-40 overflow-hidden flex items-center justify-center">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 border-4 border-gray-300 border-t-red-500 rounded-full"
            />
          </div>
        ) : thumbnail ? (
          <motion.img
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            src={thumbnail}
            alt={file.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <FileText className="w-12 h-12 mb-2" />
            <span className="text-xs">No preview</span>
          </div>
        )}

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
      </div>

      {/* Info Section */}
      <div className="p-4">
        {/* File Name */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="font-semibold text-sm text-gray-900 truncate mb-2"
          title={file.name}
        >
          {fileName}
        </motion.h3>

        {/* File Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-2 gap-2 text-xs"
        >
          <div className="bg-gray-100 rounded px-2 py-1">
            <span className="text-gray-600">Size:</span>
            <p className="text-gray-900 font-semibold">{fileSize}</p>
          </div>
          <div className="bg-gray-100 rounded px-2 py-1">
            <span className="text-gray-600">Pages:</span>
            <p className="text-gray-900 font-semibold">{pageCount}</p>
          </div>
        </motion.div>
      </div>

      {/* Drag Indicator */}
      <div className="absolute inset-0 pointer-events-none rounded-xl border-2 border-transparent group-hover:border-red-300 transition-colors duration-200" />
    </motion.div>
  );
}
