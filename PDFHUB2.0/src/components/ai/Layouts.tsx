import React from "react";
import { motion } from "framer-motion";

interface SplitLayoutProps {
  left: React.ReactNode;
  right: React.ReactNode;
  leftWidth?: string;
  rightWidth?: string;
}

export const SplitLayout: React.FC<SplitLayoutProps> = ({
  left,
  right,
  leftWidth = "w-2/5",
  rightWidth = "w-3/5",
}) => {
  return (
    <div className={`flex gap-6 h-full`}>
      <div className={`${leftWidth} overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent`}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          {left}
        </motion.div>
      </div>
      <div className={`${rightWidth} overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent`}>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
        >
          {right}
        </motion.div>
      </div>
    </div>
  );
};

interface PageHeaderProps {
  title: string;
  subtitle: string;
  icon?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  icon,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="mb-8"
    >
      <div className="flex items-center gap-4 mb-3">
        {icon && <div className="text-blue-600 text-4xl">{icon}</div>}
        <h1 className="text-4xl font-bold text-gray-900">{title}</h1>
      </div>
      <p className="text-lg text-gray-600 max-w-2xl">{subtitle}</p>
    </motion.div>
  );
};

interface PageContainerProps {
  children: React.ReactNode;
  maxWidth?: string;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  children,
  maxWidth = "max-w-7xl",
}) => {
  return (
    <div className={`min-h-screen bg-white`}>
      <div className={`${maxWidth} mx-auto px-6 py-8`}>{children}</div>
    </div>
  );
};

interface PdfPreviewSidebarProps {
  fileName: string;
  pageCount: number;
  fileSize: string;
  thumbnail?: string;
}

export const PdfPreviewSidebar: React.FC<PdfPreviewSidebarProps> = ({
  fileName,
  pageCount,
  fileSize,
  thumbnail,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
    >
      {thumbnail && (
        <div className="mb-4 bg-gray-100 rounded-lg overflow-hidden">
          <img
            src={thumbnail}
            alt={fileName}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 mb-1">File Name</p>
          <p className="text-gray-900 font-medium truncate">{fileName}</p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm text-gray-600 mb-1">Pages</p>
            <p className="text-lg font-semibold text-gray-900">{pageCount}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">File Size</p>
            <p className="text-lg font-semibold text-gray-900">{fileSize}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
