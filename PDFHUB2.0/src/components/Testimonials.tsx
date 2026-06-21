import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialProps {
  author: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

function TestimonialCard({ author, role, avatar, text, rating }: TestimonialProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="bg-white p-8 rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-all"
    >
      <div className="flex items-center gap-1 mb-4">
        {[...Array(rating)].map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <p className="text-gray-700 mb-6 leading-relaxed italic">"{text}"</p>

      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold">
          {avatar[0]}
        </div>
        <div>
          <p className="font-semibold text-gray-900">{author}</p>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  const testimonials = [
    {
      author: "Sarah Chen",
      role: "Product Manager",
      avatar: "SC",
      text: "PDFHub transformed how our team handles document processing. The AI features are incredibly powerful and save us hours every week.",
      rating: 5,
    },
    {
      author: "Michael Rodriguez",
      role: "Legal Professional",
      avatar: "MR",
      text: "The contract analysis feature is a game-changer. It accurately identifies key clauses and flags potential issues instantly.",
      rating: 5,
    },
    {
      author: "Emma Watson",
      role: "Academic Researcher",
      avatar: "EW",
      text: "Finally, a PDF tool that actually understands research papers. The summarization and note-generation features are brilliant.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-xl text-gray-600">
            See what users love about PDFHub
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
