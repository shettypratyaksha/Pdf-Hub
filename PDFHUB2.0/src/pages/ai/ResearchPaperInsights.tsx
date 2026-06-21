import React, { useState } from "react";
import { BookMarked, Sparkles } from "lucide-react";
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
import { extractPdfText } from "../../utils/pdfExtractor";
import { useNavigate } from "react-router-dom";

interface ResearchInsights {
  abstractSummary: string;
  researchQuestion: string;
  methodology: string;
  keyFindings: string[];
  limitations: string[];
  futureScope: string[];
  citations: Array<{ title: string; authors: string; year: number }>;
}

const ResearchPaperInsights: React.FC = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [insights, setInsights] = useState<ResearchInsights | null>(null);


  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
  };

const handleAnalyze = async () => {
    
  if (!uploadedFile) return;

  setIsProcessing(true);

  try {
    const pdfContent = await extractPdfText(uploadedFile);

    const response = await fetch(
      "http://localhost:5000/api/research-insights",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ pdfContent }),
      }
    );

    if (!response.ok) {
      throw new Error("Backend Error");
    }

    const data = await response.json();

    setInsights(data.insights);

  } catch (err) {
    console.error(err);
    alert("Research analysis failed");
  } finally {
    setIsProcessing(false);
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
            title="Research Paper Insights"
            subtitle="Upload an academic paper and get AI-powered insights on methodology, findings, and impact."
            icon={<BookMarked size={40} />}
          />

          <div className="max-w-2xl">
            <PdfUploadZone onFileSelect={handleFileSelect} />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (!insights) {
    return (
      <PageContainer>
        <button
          onClick={() => {
            setUploadedFile(null);
            setInsights(null);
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
                  pageCount={Math.floor(Math.random() * 100) + 1}
                  fileSize={(uploadedFile.size / 1024 / 1024).toFixed(2) + " MB"}
                />
              </>
            }
            right={
              <>
                <SettingsCard title="Paper Analysis">
                  <p className="text-gray-700 mb-6">
                    I'll extract and summarize:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Abstract and main findings",
                      "Research questions",
                      "Methodology overview",
                      "Key discoveries",
                      "Limitations and gaps",
                      "Future research directions",
                      "Important citations",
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
                        <BookMarked size={18} />
                        Analyze Paper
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
            setInsights(null);
          }}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
        >
          ← Back
        </button>

        <div>
          <h1 className="text-3xl font-bold text-gray-900">Paper Insights</h1>
          <p className="text-gray-600 mt-1">{uploadedFile?.name}</p>
        </div>

        <div className="space-y-4">
          <ResponseSection
            sections={[
              {
                title: "Abstract Summary",
                icon: <Sparkles size={20} />,
                content: (
                  <p className="text-gray-700 leading-relaxed">
                    {insights.abstractSummary}
                  </p>
                ),
              },
              {
                title: "Research Question",
                icon: <BookMarked size={20} />,
                content: (
                  <p className="text-gray-700 leading-relaxed">
                    {insights.researchQuestion}
                  </p>
                ),
              },
              {
                title: "Methodology",
                icon: <BookMarked size={20} />,
                content: (
                  <p className="text-gray-700 leading-relaxed">
                    {insights.methodology}
                  </p>
                ),
              },
              {
                title: "Key Findings",
                icon: <Sparkles size={20} />,
                content: (
                  <ul className="space-y-2">
                    {insights.keyFindings.map((finding, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed"
                      >
                        <span className="text-blue-600 font-semibold">•</span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Limitations",
                icon: <BookMarked size={20} />,
                content: (
                  <ul className="space-y-2">
                    {insights.limitations.map((limitation, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed"
                      >
                        <span className="text-yellow-600 font-semibold">!</span>
                        <span>{limitation}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Future Scope",
                icon: <Sparkles size={20} />,
                content: (
                  <ul className="space-y-2">
                    {insights.futureScope.map((scope, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-gray-700 leading-relaxed"
                      >
                        <span className="text-green-600 font-semibold">→</span>
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Important Citations",
                icon: <BookMarked size={20} />,
                content: (
                  <div className="space-y-3">
                    {insights.citations.map((citation, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <p className="font-medium text-gray-900">
                          {citation.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          {citation.authors} ({citation.year})
                        </p>
                      </div>
                    ))}
                  </div>
                ),
              },
            ]}
          />
        </div>
      </div>
    </PageContainer>
  );
};

export default ResearchPaperInsights;
