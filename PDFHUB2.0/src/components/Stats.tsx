import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface StatProps {
  value: number;
  label: string;
  suffix: string;
}

function StatCounter({ value, label, suffix }: StatProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const increment = value / 50;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current < value) {
        setCount(Math.floor(current));
      } else {
        setCount(value);
        clearInterval(timer);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileInView={{ scale: 1, opacity: 1 }}
      initial={{ scale: 0.5, opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
        {count}
        {suffix}
      </div>
      <p className="text-gray-600 font-medium">{label}</p>
    </motion.div>
  );
}

export default function Stats() {
  const stats = [
    { value: 1000000, label: "PDFs Processed", suffix: "M+" },
    { value: 100000, label: "Active Users", suffix: "K+" },
    { value: 999, label: "Uptime", suffix: ".9%" },
    { value: 50, label: "Tools Available", suffix: "+" },
  ];

  return (
    <section className="py-20 bg-linear-to-r from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <StatCounter key={index} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
