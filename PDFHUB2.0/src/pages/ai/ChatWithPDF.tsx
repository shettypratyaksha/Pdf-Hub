import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { extractPdfText } from "../../utils/pdfExtractor";
import {
  PdfUploadZone,
  PageHeader,
  PageContainer,
  ChatContainer,
  FloatingInput,
  SplitLayout,
  PdfPreviewSidebar,
} from "../../components/ai";
import { useNavigate } from "react-router-dom";

interface Message {
  role: "user" | "assistant";
  content: React.ReactNode;
}

const ChatWithPDF: React.FC = () => {
  const navigate = useNavigate();

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const [pdfText, setPdfText] = useState("");
  const [isProcessingPdf, setIsProcessingPdf] = useState(false);

  // ✅ FIXED: async function
  const handleFileSelect = async (file: File) => {
    setUploadedFile(file);
    setIsProcessingPdf(true);

    setMessages([
      {
        role: "assistant",
        content: `Loading "${file.name}"... Please wait while I process the PDF.`,
      },
    ]);

    try {
      const text = await extractPdfText(file);
      setPdfText(text);

      setMessages([
        {
          role: "assistant",
          content: `Great! I've loaded "${file.name}". Ask me anything about this PDF.`,
        },
      ]);
    } catch (err) {
      console.error("PDF extraction failed:", err);

      setMessages([
        {
          role: "assistant",
          content: "Failed to read PDF. Please try another file.",
        },
      ]);
    } finally {
      setIsProcessingPdf(false);
    }
  };

  const handleSendMessage = async (message: string) => {
    if (!pdfText || isProcessingPdf) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Please wait, PDF is still processing...",
        },
      ]);
      return;
    }

    setMessages((prev) => [
      ...prev,
      { role: "user", content: message },
    ]);

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat-pdf", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
        message,
        pdfContent: pdfText,
        }),
      });

      const data = await response.json();
      console.log("Backend response:", data);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply || "No response from AI",
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Error connecting to server.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // ---------------- UI ----------------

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
            title="Chat with PDF"
            subtitle="Upload a PDF and have an intelligent conversation about its content."
            icon={<MessageCircle size={40} />}
          />

          <div className="max-w-2xl">
            <PdfUploadZone onFileSelect={handleFileSelect} />
          </div>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="max-w-7xl">
      <button
        onClick={() => {
          setUploadedFile(null);
          setMessages([]);
          setPdfText("");
        }}
        className="text-blue-600 hover:text-blue-700 font-medium text-sm mb-6 flex items-center gap-1"
      >
        ← Back
      </button>

      <div className="h-[calc(100vh-180px)] bg-white rounded-xl border border-gray-200 overflow-hidden">
        <SplitLayout
          leftWidth="w-1/4"
          rightWidth="w-3/4"
          left={
            <div className="p-6 bg-gray-50 border-r border-gray-200 h-full flex flex-col">
              <PdfPreviewSidebar
                fileName={uploadedFile.name}
                pageCount={Math.floor(Math.random() * 100) + 1}
                fileSize={
                  (uploadedFile.size / 1024 / 1024).toFixed(2) + " MB"
                }
              />

              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-blue-900 font-medium mb-2">
                    💡 Tips
                  </p>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Ask specific questions</li>
                    <li>• Request summaries</li>
                    <li>• Extract key data</li>
                    <li>• Compare sections</li>
                  </ul>
                </div>
              </div>
            </div>
          }
          right={
            <div className="p-6 flex flex-col h-full">
              <div className="mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Chat Workspace
                </h2>
                <p className="text-sm text-gray-600">
                  {uploadedFile.name}
                </p>
              </div>

              <ChatContainer
                messages={messages}
                isLoading={isLoading || isProcessingPdf}
              />

              <FloatingInput
                onSubmit={handleSendMessage}
                disabled={isLoading || isProcessingPdf}
                placeholder="Ask anything about this PDF..."
              />
            </div>
          }
        />
      </div>
    </PageContainer>
  );
};

export default ChatWithPDF;