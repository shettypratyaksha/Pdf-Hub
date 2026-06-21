import React, { useState } from "react";
import { ScrollText, AlertTriangle, CheckCircle, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";
import {
  PdfUploadZone,
  PageHeader,
  PageContainer,
  ResponseSection,
  SettingsCard,
  SplitLayout,
  PdfPreviewSidebar,
} from "../../components/ai";
import { useNavigate } from "react-router-dom";
import { extractPdfText } from "../../utils/pdfExtractor";

interface RiskIndicator {
  label: string;
  status: "safe" | "attention" | "high-risk";
}

interface ContractAnalysisResult {
  criticalClauses: string[];
  obligations: string[];
  deadlines: Array<{ date: string; description: string }>;
  riskAreas: RiskIndicator[];
  potentialIssues: string[];
  recommendations: string[];
}

const ContractAnalysis: React.FC = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [analysis, setAnalysis] = useState<ContractAnalysisResult | null>(null);



  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
  };

const handleAnalyze = async () => {
  if (!uploadedFile) return;

  setIsProcessing(true);

  try {
    const contractText =
      await extractPdfText(uploadedFile);

    console.log(contractText);

    const response = await fetch(
      "http://localhost:5000/api/analyze-contract",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contractText,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Backend error");
    }

    const data = await response.json();

    console.log(data);

    setAnalysis(data.analysis);

  } catch (err) {
    console.log(err);

    alert("Contract analysis failed");
  } finally {
    setIsProcessing(false);
  }
};

  const getRiskColor = (status: "safe" | "attention" | "high-risk") => {
    switch (status) {
      case "safe":
        return "bg-green-100 text-green-700 border-green-300";
      case "attention":
        return "bg-yellow-100 text-yellow-700 border-yellow-300";
      case "high-risk":
        return "bg-red-100 text-red-700 border-red-300";
    }
  };

  const getRiskIcon = (status: "safe" | "attention" | "high-risk") => {
    switch (status) {
      case "safe":
        return <CheckCircle size={16} />;
      case "attention":
        return <AlertCircle size={16} />;
      case "high-risk":
        return <AlertTriangle size={16} />;
    }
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
            title="Contract Analysis"
            subtitle="Upload your contracts and get AI-powered legal insights on obligations, deadlines, and risks."
            icon={<ScrollText size={40} />}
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
                  pageCount={Math.floor(Math.random() * 20) + 1}
                  fileSize={(uploadedFile.size / 1024 / 1024).toFixed(2) + " MB"}
                />
              </>
            }
            right={
              <>
                <SettingsCard title="Legal Analysis">
                  <p className="text-gray-700 mb-6">
                    I'll identify and analyze:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Critical contract clauses",
                      "Key obligations and responsibilities",
                      "Important deadlines",
                      "Risk areas and flags",
                      "Potential issues",
                      "Recommendations for negotiation",
                    ].map((item, idx) => (
                      <li key={idx} className="flex gap-3 text-gray-700">
                        <span className="text-blue-600 font-semibold">✓</span>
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
                        <ScrollText size={18} />
                        Analyze Contract
                      </>
                    )}
                  </motion.button>
                </SettingsCard>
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
          <h1 className="text-3xl font-bold text-gray-900">
            Contract Analysis
          </h1>
          <p className="text-gray-600 mt-1">{uploadedFile?.name}</p>
        </div>

        {/* Risk Areas Overview */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Risk Assessment
          </h3>
          <div className="flex flex-wrap gap-3">
            {analysis.riskAreas.map((risk, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border ${getRiskColor(risk.status)}`}
              >
                {getRiskIcon(risk.status)}
                <span className="font-medium text-sm">{risk.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Analysis Sections */}
        <div className="space-y-4">
          <ResponseSection
            sections={[
              {
                title: "Critical Clauses",
                icon: <AlertTriangle size={20} />,
                content: (
                  <ul className="space-y-2">
                    {analysis.criticalClauses.map((clause, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed text-sm"
                      >
                        <span className="text-red-600 font-semibold">•</span>
                        <span>{clause}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Obligations",
                icon: <ScrollText size={20} />,
                content: (
                  <ul className="space-y-2">
                    {analysis.obligations.map((obligation, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed text-sm"
                      >
                        <span className="text-blue-600 font-semibold">→</span>
                        <span>{obligation}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Key Deadlines",
                icon: <AlertCircle size={20} />,
                content: (
                  <div className="space-y-2">
                    {analysis.deadlines.map((deadline, idx) => (
                      <div
                        key={idx}
                        className="flex gap-4 p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <div className="font-medium text-gray-900 min-w-fit">
                          {deadline.date}
                        </div>
                        <div className="text-gray-700 text-sm">
                          {deadline.description}
                        </div>
                      </div>
                    ))}
                  </div>
                ),
              },
              {
                title: "Potential Issues",
                icon: <AlertTriangle size={20} />,
                content: (
                  <ul className="space-y-2">
                    {analysis.potentialIssues.map((issue, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed text-sm"
                      >
                        <span className="text-red-600 font-semibold">!</span>
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Recommendations",
                icon: <CheckCircle size={20} />,
                content: (
                  <ul className="space-y-2">
                    {analysis.recommendations.map((rec, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed text-sm"
                      >
                        <span className="text-green-600 font-semibold">✓</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
            ]}
          />
        </div>
      </div>
    </PageContainer>
  );
};

export default ContractAnalysis;
