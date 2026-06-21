import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Mergepdf from "./pages/Mergepdf";
import MergeSuccess from "./pages/MergeSuccess";
import TestAI from "./pages/TestAI";
import SummarizeDocument from "./pages/ai/SummarizeDocument";
import ChatWithPDF from "./pages/ai/ChatWithPDF";
import GenerateNotes from "./pages/ai/GenerateNotes";
import ResumeAnalyzer from "./pages/ai/ResumeAnalyzer";
import ResearchPaperInsights from "./pages/ai/ResearchPaperInsights";
import ContractAnalysis from "./pages/ai/ContractAnalysis";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import { ProtectedRoute } from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard"
          element={<ProtectedRoute element={<Dashboard />} />}
        />
        
        <Route path="/merge-pdf" element={<Mergepdf />} />

        <Route path="/merge-success" element={<MergeSuccess />} />

        <Route path="/test-ai" element={<TestAI />} />

        {/* AI Features */}
       <Route path="/ai/summarize-documents" element={<SummarizeDocument />} />
        <Route path="/ai/chat" element={<ChatWithPDF />} />
        <Route path="/ai/generate-notes" element={<GenerateNotes />} />
        <Route path="/ai/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/ai/research-paper-insights" element={<ResearchPaperInsights />} />
        <Route path="/ai/contract-analysis" element={<ContractAnalysis />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;