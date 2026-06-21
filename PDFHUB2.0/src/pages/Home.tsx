import { motion } from "framer-motion";
import NavBar from "../components/NavBar";
import Hero from "../components/Hero";
import ToolCard from "../components/ToolCard";
import FeatureCard from "../components/FeatureCard";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";
import {
  Merge,
  Copy,
  Zap,
  FileText,
  Image,
  Lock,
  MessageSquare,
  BookOpen,
  FileCheck,
  Cloud,
  Shield,
  Zap as ZapIcon,
} from "lucide-react";

export default function Home() {
  const tools = [
    {
      icon: <Merge size={24} />,
      title: "Merge PDF",
      description: "Combine multiple PDFs into a single document",
      color: "bg-blue-500",
      path: "/merge-pdf"
    },
    {
      icon: <Copy size={24} />,
      title: "Split PDF",
      description: "Extract specific pages from your PDF files",
      color: "bg-purple-500",
    },
    {
      icon: <Zap size={24} />,
      title: "Compress PDF",
      description: "Reduce file size without compromising quality",
      color: "bg-green-500",
    },
    {
      icon: <FileText size={24} />,
      title: "PDF to Word",
      description: "Convert PDFs to editable Word documents",
      color: "bg-red-500",
    },
    {
      icon: <FileText size={24} />,
      title: "Word to PDF",
      description: "Transform Word files into professional PDFs",
      color: "bg-orange-500",
    },
    {
      icon: <Image size={24} />,
      title: "PDF to JPG",
      description: "Export PDF pages as high-quality images",
      color: "bg-pink-500",
    },
    {
      icon: <Image size={24} />,
      title: "JPG to PDF",
      description: "Combine images into a single PDF document",
      color: "bg-indigo-500",
    },
    {
      icon: <Merge size={24} />,
      title: "Organize PDF",
      description: "Rearrange, rotate, and reorganize PDF pages",
      color: "bg-cyan-500",
    },
    {
      icon: <Lock size={24} />,
      title: "Protect PDF",
      description: "Add password protection to your PDFs",
      color: "bg-red-600",
    },
    {
      icon: <MessageSquare size={24} />,
      title: "Chat with PDF",
      description: "Ask questions about your PDF content using AI",
      color: "bg-emerald-500",
      path: "/ai/chat"
    },
    {
      icon: <FileCheck size={24} />,
      title: "Resume Analyzer",
      description: "Get AI-powered feedback on your resume",
      color: "bg-violet-500",
      path: "/ai/resume-analyzer"
    },
    {
      icon: <BookOpen size={24} />,
      title: "Research Paper Insights",
      description: "Summarize and extract key findings from papers",
      color: "bg-teal-500",
      path: "/ai/research-paper-insights"
    },
  ];

  const aiFeatures = [
    {
      icon: "💬",
      title: "Chat with PDF",
      description: "Ask questions and have natural conversations about your PDF content",
      linear: "bg-linear-to-br from-blue-500 to-blue-600",
      path: "/ai/chat",
    },
    {
      icon: "📝",
      title: "Summarize Documents",
      description: "Generate concise summaries of long PDF documents instantly",
      linear: "bg-linear-to-br from-purple-500 to-purple-600",
      path: "/ai/summarize-documents",
    },
    {
      icon: "✏️",
      title: "Generate Notes",
      description: "Automatically extract and organize key points from PDFs",
      linear: "bg-linear-to-br from-pink-500 to-pink-600",
      path: "/ai/generate-notes",
    },
    {
      icon: "🎯",
      title: "Resume Analysis",
      description: "Get AI suggestions to improve your resume and increase chances",
      linear: "bg-linear-to-br from-green-500 to-green-600",
      path: "/ai/resume-analyzer",
    },
    {
      icon: "🔬",
      title: "Research Paper Insights",
      description: "Extract abstracts, findings, and citations automatically",
      linear: "bg-linear-to-br from-orange-500 to-orange-600",
      path: "/ai/research-paper-insights",
    },
    {
      icon: "📋",
      title: "Contract Analysis",
      description: "Identify key clauses and potential risks in contracts",
      linear: "bg-linear-to-br from-red-500 to-red-600",
      path: "/ai/contract-analysis",
    },
  ];

  const whyChoose = [
    {
      icon: <Zap size={32} />,
      title: "Lightning Fast",
      description: "Process files instantly with our optimized infrastructure",
    },
    {
      icon: <Shield size={32} />,
      title: "Bank-Level Security",
      description: "Your files are encrypted and never stored on our servers",
    },
    {
      icon: <Cloud size={32} />,
      title: "Cloud-Based",
      description: "Access your tools from anywhere, on any device",
    },
    {
      icon: <ZapIcon size={32} />,
      title: "AI-Enhanced",
      description: "Powered by cutting-edge AI technology for smart processing",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="w-full bg-white">
      <NavBar />
      <Hero />

      {/* Tools Grid Section */}
      <section className="py-20 bg-white">
        <section id="tools">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              All the tools you need in one place
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive PDF solutions for every use case
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-3 lg:grid-cols-4 gap-6"
          >
            {tools.map((tool, index) => (
              <motion.div key={index} variants={itemVariants}>
                <ToolCard {...tool} />
              </motion.div>
            ))}
          </motion.div>
        </div>
        
</section>
      </section>

      {/* AI Features Section */}
      <section className="py-20 bg-linear-to-br from-gray-50 to-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AI-Powered PDF Intelligence
            </h2>
            <p className="text-xl text-gray-600">
              Experience the future of document processing
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {aiFeatures.map((feature, index) => (
              <motion.div key={index} variants={itemVariants}>
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose PDFHub?
            </h2>
            <p className="text-xl text-gray-600">
              Superior to alternatives in every way
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid md:grid-cols-2 gap-8"
          >
            {whyChoose.map((item, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ x: 8 }}
                className="flex gap-6 p-6 rounded-xl bg-gray-50 hover:bg-blue-50 transition-all"
              >
                <div className="shrink-0 text-blue-600">{item.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <Stats />

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-linear-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to revolutionize your PDF workflow?
            </h2>
            <p className="text-xl text-blue-100 mb-10">
              Join thousands of professionals using PDFHub 2.0
            </p>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(0, 0, 0, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-blue-600 px-10 py-4 rounded-xl font-bold text-lg hover:shadow-2xl transition-all"
            >
              Get Started for Free
            </motion.button>

            <p className="text-blue-100 text-sm mt-6">No credit card required • Instant access</p>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}