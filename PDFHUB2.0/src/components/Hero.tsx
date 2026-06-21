import { motion } from "framer-motion";
import { Upload, ArrowRight } from "lucide-react";

import { useRef, useState } from "react";





export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };



  
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSelectFile = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (file) {
      setPdfFile(file);
      console.log("Selected PDF:", file);
      console.log("Name:", file.name);
      console.log("Size:", file.size);
    }
  };




  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-gray-50 pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center py-20"
        >


          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
          >
            Every tool you need to work with
            <span className="block bg-linear-to-rrom-blue-600 to-blue-800 bg-clip-text text-transparent">
              PDFs
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Merge, split, compress, convert, organize, and analyze PDFs with
            AI-powered tools. All in one platform, no signup required.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col md:flex-row gap-4 justify-center mb-12"
          >


                <>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,application/pdf"
        className="hidden"
        onChange={handleFileChange}
      />

      
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(37, 99, 235, 0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 bg-linear-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all"
              onClick={handleSelectFile}
            >
              <Upload size={20} />
              Select PDF Files
            </motion.button>
        </>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-900 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all"

            onClick={() => {
                document
                .getElementById("tools")
                ?.scrollIntoView({ behavior: "smooth" });
            }}

           >
              Learn More
              <ArrowRight size={20} />
            </motion.button>
          </motion.div>

          {/* Drag & Drop Area */}
          <motion.div

            onClick={handleSelectFile}

            variants={itemVariants}
            whileHover={{ borderColor: "#2563eb", backgroundColor: "rgba(37, 99, 235, 0.02)" }}
            className="border-2 border-dashed border-gray-300 rounded-2xl p-12 bg-gray-50 transition-all cursor-pointer"
          >
            <div className="text-center">


                    {pdfFile ? (
      <>
        <div className="mb-4 text-6xl">📄</div>

        <h3 className="text-xl font-bold text-gray-900">
          {pdfFile.name}
        </h3>

        <p className="text-gray-500 mt-2">
          {(pdfFile.size / 1024 / 1024).toFixed(2)} MB
        </p>

        <button
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Continue
        </button>
      </>
    ) : (<>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-4"
              >
                <Upload size={48} className="mx-auto text-blue-500" />
              </motion.div>
              <p className="text-gray-600 mb-2">
                <span className="font-semibold text-gray-900">Drag and drop</span> your PDF files here
              </p>
              <p className="text-sm text-gray-500">or click to browse</p>
             </>
             )}
              </div>
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap justify-center gap-8 mt-12 text-sm text-gray-600"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-500 font-bold">✓</span> No signup required
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 font-bold">✓</span> Secure & Private
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500 font-bold">✓</span> Instant Processing
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
