import { useState, useCallback, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import UploadZone from "../components/UploadZone";
import PDFCard from "../components/PDFCard";
import MergeSidebar from "../components/MergeSidebar";
import ProgressModal from "../components/ProgressModal";
import { mergePDFs } from "../services/pdfService";

// Sortable PDF Card Wrapper
function SortablePDFCard({
  file,
  index,
  onRemove,
}: {
  file: File;
  index: number;
  onRemove: () => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: file.name + index });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
      <PDFCard
        file={file}
        index={index}
        onRemove={onRemove}
        isDragging={isDragging}
      />
    </div>
  );
}

export default function MergePDF() {
  const navigate = useNavigate();

  const [files, setFiles] = useState<File[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showProgress, setShowProgress] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Calculate statistics
  const stats = useMemo(() => {
    let totalPages = 0;
    let totalSizeBytes = 0;

    files.forEach((file) => {
      totalSizeBytes += file.size;
    });

    return {
      fileCount: files.length,
      totalPages, // Will be updated from PDF analysis
      totalSizeBytes,
    };
  }, [files]);

  const handleAddFiles = useCallback((newFiles: File[]) => {
    setFiles((prev) => [...prev, ...newFiles]);
  }, []);

  const handleRemoveFile = useCallback((index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = files.findIndex((f) => f.name + files.indexOf(f) === active.id);
      const newIndex = files.findIndex((f) => f.name + files.indexOf(f) === over.id);

      if (oldIndex >= 0 && newIndex >= 0) {
        setFiles((items) => arrayMove(items, oldIndex, newIndex));
      }
    }
  };

  const handleMerge = async () => {
    if (files.length < 2) {
      alert("Please select at least 2 PDF files to merge");
      return;
    }

    try {
      setIsLoading(true);
      setShowProgress(true);

      // Simulate a minimum loading time for better UX
      const startTime = Date.now();

      // Merge PDFs
      const mergedBytes = await mergePDFs(files);

      // Calculate output statistics
      const outputSize = mergedBytes.length;
      const outputSizeFormatted =
        outputSize > 1024 * 1024
          ? `${(outputSize / (1024 * 1024)).toFixed(2)} MB`
          : `${(outputSize / 1024).toFixed(2)} KB`;

      // Calculate total pages from files
      let totalPages = 0;
      for (const file of files) {
        try {
          // This is a rough estimate - will be enhanced with actual page count
          const arrayBuffer = await file.arrayBuffer();
          // Count occurrences of "endobj" as a rough page count
          const text = new TextDecoder().decode(arrayBuffer);
          const pageCount = (text.match(/\/Type\s*\/Page[^s]/g) || []).length;
          totalPages += Math.max(pageCount, 1);
        } catch {
          totalPages += 1;
        }
      }

      // Ensure minimum loading time for good UX (1.5s)
      const elapsed = Date.now() - startTime;
      if (elapsed < 1500) {
        await new Promise((resolve) => setTimeout(resolve, 1500 - elapsed));
      }

      // Store in localStorage
      localStorage.setItem("mergedPdf", JSON.stringify(Array.from(mergedBytes)));
      localStorage.setItem("mergeStats", JSON.stringify({
        fileCount: files.length,
        totalPages,
        outputSize: outputSizeFormatted,
      }));

      setShowProgress(false);
      navigate("/merge-success");
    } catch (error) {
      console.error("Error merging PDFs:", error);
      alert("Error merging PDFs. Please try again.");
      setShowProgress(false);
    } finally {
      setIsLoading(false);
    }
  };

  const fileIds = useMemo(
    () => files.map((f, i) => f.name + i),
    [files]
  );

  // Show upload screen if no files selected
  if (files.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white py-12 md:py-20">
        <UploadZone onFilesAdded={handleAddFiles} isLoading={isLoading} />
      </div>
    );
  }

  // Show file management screen
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border-b border-gray-200 bg-white sticky top-0 z-40 shadow-sm"
      >
        <div className="max-w-7xl mx-auto px-4 py-6 md:py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Merge PDFs
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {files.length} file{files.length !== 1 ? "s" : ""} selected
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFiles([])}
              className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition-colors"
            >
              Start Over
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* File Management Area - 2/3 width on desktop */}
          <div className="lg:col-span-2">
            {/* Upload More Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <label
                className={`
                  flex items-center justify-center gap-3 py-4 px-6 rounded-xl
                  border-2 border-dashed border-red-300 hover:border-red-500
                  bg-red-50 hover:bg-red-100
                  cursor-pointer transition-all duration-200
                  ${isLoading ? "opacity-50 cursor-not-allowed" : ""}
                `}
              >
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                  +
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">
                    Add more PDFs
                  </p>
                  <p className="text-xs text-gray-600">
                    Click or drag files to add
                  </p>
                </div>
                <input
                  type="file"
                  multiple
                  accept=".pdf"
                  hidden
                  onChange={(e) => {
                    const selected = Array.from(e.target.files || []);
                    if (selected.length > 0) {
                      handleAddFiles(selected);
                    }
                  }}
                  disabled={isLoading}
                />
              </label>
            </motion.div>

            {/* Files List with Drag and Drop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  Drag to reorder files
                </h2>
              </div>

              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={fileIds}
                  strategy={verticalListSortingStrategy}
                >
                  <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                      {files.map((file, index) => (
                        <motion.div
                          key={file.name + index}
                          layout
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                        >
                          <SortablePDFCard
                            file={file}
                            index={index}
                            onRemove={() => handleRemoveFile(index)}
                          />
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </SortableContext>
              </DndContext>
            </motion.div>
          </div>

          {/* Sidebar - 1/3 width on desktop */}
          <div>
            <MergeSidebar
              fileCount={stats.fileCount}
              totalPages={stats.totalPages}
              totalSizeBytes={stats.totalSizeBytes}
              onMerge={handleMerge}
              isLoading={isLoading}
              isMobile={false}
            />
          </div>
        </div>

        {/* Mobile Merge Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden mt-8"
        >
          <MergeSidebar
            fileCount={stats.fileCount}
            totalPages={stats.totalPages}
            totalSizeBytes={stats.totalSizeBytes}
            onMerge={handleMerge}
            isLoading={isLoading}
            isMobile={true}
          />
        </motion.div>
      </div>

      {/* Progress Modal */}
      <ProgressModal isOpen={showProgress} />
    </div>
  );
}