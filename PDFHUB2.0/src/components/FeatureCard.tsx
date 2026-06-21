import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  linear: string;
  path?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  linear,
  path
}: FeatureCardProps) {
  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => path && navigate(path)}
      className={`p-8 rounded-2xl text-white ${linear} shadow-lg hover:shadow-2xl transition-shadow cursor-pointer`}
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl mb-4"
      >
        {icon}
      </motion.div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-white/80 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
