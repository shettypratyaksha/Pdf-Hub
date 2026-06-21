import React, { useState } from "react";
import { FileText, Sparkles, Download,} from "lucide-react";
import { motion } from "framer-motion";
import { extractPdfText } from "../../utils/pdfExtractor";
import {
  PdfUploadZone,
  PageContainer,
  ResponseSection,
  SettingsCard,
  RadioButtonGroup,
  SplitLayout,
  PdfPreviewSidebar,
} from "../../components/ai";
import { useNavigate } from "react-router-dom";

interface SummaryContent {
  executiveSummary: string;
  mainTopics: string[];
  keyInsights: string[];
  importantFacts: string[];
  conclusion: string;
}

const SummarizeDocument: React.FC = () => {
  const navigate = useNavigate();

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [summaryLength, setSummaryLength] = useState("medium");
  const [summaryStyle, setSummaryStyle] = useState("professional");

  const [isProcessing, setIsProcessing] = useState(false);
  const [summary, setSummary] = useState<SummaryContent | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  // 📌 File upload
  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    setSummary(null);
  };

  // REAL AI ANALYSIS
  const handleAnalyze = async () => {
    if (!uploadedFile) return;

    setIsProcessing(true);

    try {
      // 1. Extract PDF text
      const pdfText = await extractPdfText(uploadedFile);

      // 2. Send to backend
      const response = await fetch(
        "http://localhost:5000/api/summarize-pdf",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            pdfContent: pdfText,
            summaryLength,
            summaryStyle,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      // 3. Set AI response
      setSummary(data.summary);

    } catch (err) {
      console.error("Summarization failed:", err);
      alert("Failed to generate summary. Check backend.");
    } finally {
      setIsProcessing(false);
    }
  };

  // 📌 Copy text
  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // 📌 Export summary
  const handleExport = () => {
    if (!summary) return;

    const text = `
DOCUMENT SUMMARY
================

EXECUTIVE SUMMARY
${summary.executiveSummary}

MAIN TOPICS
${summary.mainTopics.map((t) => `• ${t}`).join("\n")}

KEY INSIGHTS
${summary.keyInsights.map((i) => `• ${i}`).join("\n")}

IMPORTANT FACTS
${summary.importantFacts.map((f) => `• ${f}`).join("\n")}

CONCLUSION
${summary.conclusion}
    `;

    const blob = new Blob([text], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = `summary-${Date.now()}.txt`;
    a.click();
  };

  // ---------------- UI ----------------

  if (!uploadedFile) {
    return (
      <PageContainer>
        <div className="space-y-8">
          <button
            onClick={() => navigate("/")}
            className="text-blue-600 text-sm"
          >
            ← Back
          </button>

          <h1 className="text-2xl font-bold flex items-center gap-2">
            <FileText /> AI Document Summarizer
          </h1>

          <PdfUploadZone onFileSelect={handleFileSelect} />
        </div>
      </PageContainer>
    );
  }

  // ---------------- SETTINGS SCREEN ----------------

  if (!summary) {
    return (
      <PageContainer>
        <div className="space-y-6">
          <button
            onClick={() => {
              setUploadedFile(null);
              setSummary(null);
            }}
            className="text-blue-600 text-sm"
          >
            ← Back
          </button>

          <SplitLayout
            leftWidth="w-2/5"
            rightWidth="w-3/5"
            left={
              <PdfPreviewSidebar
                fileName={uploadedFile.name}
                pageCount={1}
                fileSize={(uploadedFile.size / 1024 / 1024).toFixed(2) + " MB"}
              />
            }
            right={
              <SettingsCard title="Summarization Settings">
                <RadioButtonGroup
                  label="Summary Length"
                  value={summaryLength}
                  options={["Short", "Medium", "Long"]}
                  onChange={setSummaryLength}
                />

                <RadioButtonGroup
                  label="Summary Style"
                  value={summaryStyle}
                  options={[
                    "Academic",
                    "Professional",
                    "Student Notes",
                    "Executive Summary",
                  ]}
                  onChange={setSummaryStyle}
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleAnalyze}
                  disabled={isProcessing}
                  className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg"
                >
                  {isProcessing ? "Analyzing..." : "Generate Summary"}
                </motion.button>
              </SettingsCard>
            }
          />
        </div>
      </PageContainer>
    );
  }

  // ---------------- RESULT SCREEN ----------------

  return (
    <PageContainer>
      <div className="space-y-6">
        <button
          onClick={() => {
            setUploadedFile(null);
            setSummary(null);
          }}
          className="text-blue-600 text-sm"
        >
          ← Back
        </button>

        <div className="flex justify-between">
          <h1 className="text-xl font-bold">Summary Results</h1>

          <button
            onClick={handleExport}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            <Download size={16} /> Export
          </button>
        </div>

        <ResponseSection
          sections={[
            {
              title: "Executive Summary",
              icon: <Sparkles size={18} />,
              content: (
                <div>
                  <p>{summary.executiveSummary}</p>
                  <button
                    onClick={() => handleCopy(summary.executiveSummary, 0)}
                  >
                    {copiedIndex === 0 ? "Copied!" : "Copy"}
                  </button>
                </div>
              ),
            },
            {
              title: "Main Topics",
              icon: <FileText size={18} />,
              content: (
                <ul>
                  {summary.mainTopics.map((t, i) => (
                    <li key={i}>• {t}</li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Key Insights",
              icon: <Sparkles size={18} />,
              content: (
                <ul>
                  {summary.keyInsights.map((t, i) => (
                    <li key={i}>• {t}</li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Important Facts",
              icon: <FileText size={18} />,
              content: (
                <ul>
                  {summary.importantFacts.map((t, i) => (
                    <li key={i}>• {t}</li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Conclusion",
              icon: <Sparkles size={18} />,
              content: <p>{summary.conclusion}</p>,
            },
          ]}
        />
      </div>
    </PageContainer>
  );
};

export default SummarizeDocument;