import React, { useState } from "react";
import { BookOpen, Copy, Download, Check, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import {
  PdfUploadZone,
  PageHeader,
  PageContainer,
  SettingsCard,
  SplitLayout,
  PdfPreviewSidebar,
} from "../../components/ai";
import { useNavigate } from "react-router-dom";
import { extractPdfText } from "../../utils/pdfExtractor";
interface NoteSection {
  title: string;
  content: string;
  icon: React.ReactNode;
}

const GenerateNotes: React.FC = () => {
  const navigate = useNavigate();
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [notes, setNotes] = useState<NoteSection[] | null>(null);
  const [expandedSections, setExpandedSections] = useState<boolean[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const mockNotes: NoteSection[] = [
    {
      title: "Chapter Notes",
      icon: "📖",
      content: `Chapter 1: Introduction to Web Development
• Overview of modern web technologies
• History and evolution of the web
• Key concepts in frontend development
• Introduction to React ecosystem
• Understanding component-based architecture

Key Points:
- Web development has evolved significantly over the past decade
- Modern frameworks like React provide powerful tools for building user interfaces
- Component reusability is a fundamental principle
- Understanding the basics is crucial for advanced topics`,
    },
    {
      title: "Important Concepts",
      icon: "💡",
      content: `Core Concepts Summary:

1. React Components
   - Functional components vs class components
   - Props and state management
   - Component lifecycle hooks
   - Re-rendering and performance

2. State Management
   - Local component state
   - Lifting state up
   - Context API for global state
   - Advanced patterns

3. Side Effects
   - useEffect hook
   - Cleanup functions
   - Dependency arrays
   - Common pitfalls

4. Performance Optimization
   - Memoization with React.memo
   - useMemo and useCallback
   - Code splitting strategies
   - Bundle optimization`,
    },
    {
      title: "Definitions",
      icon: "📚",
      content: `Key Terminology:

• JSX: Syntax extension to JavaScript that looks like HTML/XML
• Virtual DOM: In-memory representation of the real DOM
• Props: Immutable data passed from parent to child components
• State: Mutable data owned by a component
• Hooks: Functions that let you use React features in functional components
• Context: Way to pass data through component tree without prop drilling
• Reducer: Pure function to manage state transitions
• Fiber: Internal representation of React components
• Reconciliation: Process of comparing old and new virtual DOM
• Diffing: Algorithm to identify what changed in the DOM`,
    },
    {
      title: "Formulae & Patterns",
      icon: "🔧",
      content: `Common Code Patterns:

const [state, setState] = useState(initialValue);
// Pattern for managing component state

useEffect(() => {
  // Setup
  return () => {
    // Cleanup
  };
}, [dependencies]);
// Pattern for side effects and cleanup

const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]);
// Pattern for memoizing computed values

const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
// Pattern for memoizing function references`,
    },
    {
      title: "Exam Points",
      icon: "✏️",
      content: `High-Priority Topics for Assessment:

1. Component Lifecycle
   - Mounting phase
   - Updating phase
   - Unmounting phase
   - Hooks equivalent

2. State vs Props
   - Differences and use cases
   - Data flow direction
   - When to use each

3. Performance Questions
   - Re-rendering triggers
   - Optimization techniques
   - Virtual DOM benefits

4. Common Patterns
   - Custom hooks
   - Render props
   - Higher-order components

5. Real-World Scenarios
   - Form handling
   - API integration
   - Error boundaries`,
    },
    {
      title: "Revision Notes",
      icon: "📝",
      content: `Quick Reference:

React Fundamentals:
✓ Components are reusable UI pieces
✓ Props flow downward (unidirectional)
✓ State is internal to components
✓ Events trigger state changes

Common Mistakes:
✗ Mutating state directly
✗ Missing dependency arrays
✗ Creating functions in render
✗ Not cleaning up effects

Best Practices:
✓ Use functional components
✓ Keep components small and focused
✓ Memoize expensive computations
✓ Handle errors gracefully

Testing:
✓ Test user interactions
✓ Test edge cases
✓ Mock external dependencies
✓ Aim for high coverage of critical paths`,
    },
  ];

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    setNotes(null);
    setExpandedSections([]);
  };

const handleGenerateNotes = async () => {
  if (!uploadedFile) return;

  setIsProcessing(true);

  try {
    // 1. Extract PDF text
    const pdfText = await extractPdfText(uploadedFile);

    // 2. Send to backend
    const response = await fetch(
      "http://localhost:5000/api/generate-notes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          pdfContent: pdfText,
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    // 3. Set AI response
    setNotes(data.notes);
    setExpandedSections(new Array(data.notes.length).fill(true));

  } catch (err) {
    console.error("Notes generation failed:", err);
    // Use mock data as fallback
    setNotes(mockNotes);
    setExpandedSections(new Array(mockNotes.length).fill(true));
  } finally {
    setIsProcessing(false);
  }
};

  const toggleSection = (index: number) => {
    setExpandedSections((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleExport = () => {
    if (!notes) return;
    const text = notes
      .map(
        (section) =>
          `${section.title.toUpperCase()}\n${"=".repeat(section.title.length)}\n\n${section.content}\n\n`
      )
      .join("");

    const blob = new Blob([text], { type: "text/plain" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `notes-${Date.now()}.txt`;
    a.click();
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
            title="Generate Notes"
            subtitle="Upload your study material and get organized, structured notes automatically generated."
            icon={<BookOpen size={40} />}
          />

          <div className="max-w-2xl">
            <PdfUploadZone onFileSelect={handleFileSelect} />
          </div>
        </div>
      </PageContainer>
    );
  }

  if (!notes) {
    return (
      <PageContainer>
        <button
          onClick={() => {
            setUploadedFile(null);
            setNotes(null);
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
                <SettingsCard title="Note Generation">
                  <div className="space-y-4">
                    <p className="text-gray-700">
                      I'll automatically generate comprehensive study notes with:
                    </p>
                    <ul className="space-y-2">
                      {[
                        "Chapter-wise summaries",
                        "Important concepts highlighted",
                        "Definitions and terminology",
                        "Key formulas and patterns",
                        "Exam-focused points",
                        "Revision notes",
                      ].map((item, idx) => (
                        <li
                          key={idx}
                          className="flex gap-3 text-gray-700"
                        >
                          <span className="text-blue-600 font-semibold">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleGenerateNotes}
                      disabled={isProcessing}
                      className="w-full mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      {isProcessing ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <BookOpen size={18} />
                          Generate Notes
                        </>
                      )}
                    </motion.button>
                  </div>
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
            setNotes(null);
          }}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1"
        >
          ← Back
        </button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Study Notes</h1>
            <p className="text-gray-600 mt-1">{uploadedFile?.name}</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleExport}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <Download size={18} />
            Export Notes
          </motion.button>
        </div>

        <div className="space-y-3">
          {notes.map((section, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => toggleSection(idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{section.icon}</span>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {section.title}
                  </h3>
                </div>
                <motion.div
                  animate={{ rotate: expandedSections[idx] ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown
                    size={20}
                    className="text-gray-600"
                  />
                </motion.div>
              </button>

              {expandedSections[idx] && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="border-t border-gray-200"
                >
                  <div className="px-6 py-4 space-y-3">
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed text-sm">
                      {section.content}
                    </p>
                    <div className="flex gap-2 pt-3 border-t border-gray-100">
                      <button
                        onClick={() =>
                          handleCopy(section.content, idx)
                        }
                        className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                      >
                        {copiedIndex === idx ? (
                          <>
                            <Check size={14} /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy size={14} /> Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </PageContainer>
  );
};

export default GenerateNotes;
