import React, { useState } from "react";
import { FileText, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  PdfUploadZone,
  PageHeader,
  PageContainer,
  SplitLayout,
  PdfPreviewSidebar,
} from "../../components/ai";
import { useNavigate } from "react-router-dom";
import { extractPdfText } from "../../utils/pdfExtractor";

interface AnalysisResult {
  atsScore: number;
  strengths: string[];
  weaknesses: string[];
  missingKeywords: string[];
  recommendedSkills: string[];
  suggestedImprovements: string[];
  jobMatchPercentage: number;
}


const ResumeAnalyzer: React.FC = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);



  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
  };

  const handleAnalyze = async () => {
  if (!uploadedFile) return;

  setIsProcessing(true);

  try {
    // 1. Extract text from PDF
    const resumeText = await extractPdfText(uploadedFile);
console.log("========== EXTRACTED TEXT ==========");
console.log(resumeText);
console.log("TEXT LENGTH:", resumeText.length);
    // 2. Send to backend
    const response = await fetch("http://localhost:5000/api/analyze-resume", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ resumeText }),
    });

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();
console.log("BACKEND RESPONSE:");
console.log(data);
    // 3. Set AI response
    setAnalysis(data.analysis);

  } catch (err) {
    console.error("AI Resume analysis failed:", err);
    alert("Failed to analyze resume. Check backend.");
  } finally {
    setIsProcessing(false);
  }
};

  const ScoreCircle: React.FC<{ score: number; label: string }> = ({
    score,
    label,
  }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center"
      >
        <div className="relative w-32 h-32">
          <svg
            className="transform -rotate-90"
            width="128"
            height="128"
            viewBox="0 0 128 128"
          >
            <circle
              cx="64"
              cy="64"
              r="45"
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="8"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="45"
              fill="none"
              stroke="#2563eb"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1, ease: "easeInOut" }}
              strokeDasharray={circumference}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900">{score}</div>
              <div className="text-xs text-gray-600">%</div>
            </div>
          </div>
        </div>
        <p className="mt-4 font-semibold text-gray-900">{label}</p>
      </motion.div>
    );
  };

  if (!uploadedFile) {
    return (
      <PageContainer>
        <div className="space-y-8">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 hover:text-blue-700 font-medium text-sm mb-6 flex items-center gap-1"
          >
            ← Back
          </button>

          <PageHeader
            title="Resume Analyzer"
            subtitle="Get AI-powered insights on your resume with ATS optimization tips and recruiter recommendations."
            icon={<FileText size={40} />}
          />

          <div className="max-w-2xl">
            <PdfUploadZone onFileSelect={handleFileSelect} />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (!analysis) {
    return (
      <PageContainer>
        <button
          onClick={() => {
            setUploadedFile(null);
            setAnalysis(null);
          }}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm mb-6 flex items-center gap-1"
        >
          ← Back
        </button>

        <div className="h-[calc(100vh-200px)]">
          <SplitLayout
            leftWidth="w-2/5"
            rightWidth="w-3/5"
            left={
              <>
                <PdfPreviewSidebar
                  fileName={uploadedFile.name}
                  pageCount={1}
                  fileSize={(uploadedFile.size / 1024 / 1024).toFixed(2) + " MB"}
                />
              </>
            }
            right={
              <>
                <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp size={20} className="text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Resume Analysis
                    </h3>
                  </div>
                  <p className="text-gray-700 mb-6">
                    I'll analyze your resume for:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "ATS score and optimization",
                      "Strengths and weaknesses",
                      "Missing keywords",
                      "Recommended skills",
                      "Specific improvements",
                      "Job market match percentage",
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-700">
                        <CheckCircle
                          size={18}
                          className="text-green-600 flex-shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleAnalyze}
                    disabled={isProcessing}
                    className="w-full mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <TrendingUp size={18} />
                        Analyze Resume
                      </>
                    )}
                  </motion.button>
                </div>
              </>
            }
          />
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <div className="space-y-6">
        <button
          onClick={() => {
            setUploadedFile(null);
            setAnalysis(null);
          }}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
        >
          ← Back
        </button>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Resume Analysis</h1>
          <p className="text-gray-600 mt-1">{uploadedFile?.name}</p>
        </div>

        {/* Score Cards */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm flex justify-center">
            <ScoreCircle score={analysis?.atsScore ?? 0} label="ATS Score" />
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-8 shadow-sm flex justify-center">
<ScoreCircle
  score={analysis?.jobMatchPercentage ?? 0}
  label="Job Match"
/>
          </div>
        </div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle size={20} className="text-green-600" />
              <h3 className="text-lg font-semibold text-gray-900">
                Strengths
              </h3>
            </div>
            <ul className="space-y-2">
              {analysis.strengths.map((strength, idx) => (
                <li key={idx} className="flex gap-2 text-gray-700 text-sm">
                  <span className="text-green-600 font-semibold">✓</span>
                  <span>{strength}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle size={20} className="text-yellow-600" />
              <h3 className="text-lg font-semibold text-gray-900">
                Weaknesses
              </h3>
            </div>
            <ul className="space-y-2">
              {analysis.weaknesses.map((weakness, idx) => (
                <li key={idx} className="flex gap-2 text-gray-700 text-sm">
                  <span className="text-yellow-600 font-semibold">!</span>
                  <span>{weakness}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Missing Keywords & Recommended Skills */}
        <div className="grid grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Missing Keywords
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.missingKeywords.map((keyword, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {keyword}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Recommended Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {analysis.recommendedSkills.map((skill, idx) => (
                <motion.span
                  key={idx}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Suggested Improvements */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.25 }}
          className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Suggested Improvements
          </h3>
          <ol className="space-y-3">
            {analysis.suggestedImprovements.map((improvement, idx) => (
              <li
                key={idx}
                className="flex gap-4 text-gray-700 text-sm leading-relaxed"
              >
                <span className="font-semibold text-blue-600 flex-shrink-0">
                  {idx + 1}.
                </span>
                <span>{improvement}</span>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </PageContainer>
  );
};

export default ResumeAnalyzer;
