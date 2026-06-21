import React from "react";
import { motion } from "framer-motion";

interface PremiumCardProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const PremiumCard: React.FC<PremiumCardProps> = ({
  title,
  children,
  icon,
  className = "",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      {title && (
        <div className="flex items-center gap-3 mb-4">
          {icon && <div className="text-blue-600">{icon}</div>}
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        </div>
      )}
      <div className="text-gray-700">{children}</div>
    </motion.div>
  );
};

interface ResponseSectionProps {
  sections: {
    title: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
  }[];
}

export const ResponseSection: React.FC<ResponseSectionProps> = ({
  sections,
}) => {
  return (
    <div className="space-y-4">
      {sections.map((section, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.05 }}
        >
          <PremiumCard
            title={section.title}
            icon={section.icon}
            className="cursor-default"
          >
            {section.content}
          </PremiumCard>
        </motion.div>
      ))}
    </div>
  );
};

interface SettingsCardProps {
  title: string;
  children: React.ReactNode;
}

export const SettingsCard: React.FC<SettingsCardProps> = ({
  title,
  children,
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-5">{title}</h3>
      <div className="space-y-5">{children}</div>
    </div>
  );
};

interface ButtonGroupProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export const RadioButtonGroup: React.FC<ButtonGroupProps> = ({
  label,
  value,
  options,
  onChange,
}) => {
  return (
    <div>
      <p className="text-sm font-medium text-gray-700 mb-3">{label}</p>
      <div className="space-y-2">
        {options.map((option) => (
          <label
            key={option}
            className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            <input
              type="radio"
              name={label}
              value={option}
              checked={value === option}
              onChange={(e) => onChange(e.target.value)}
              className="w-4 h-4 text-blue-600 cursor-pointer"
            />
            <span className="text-gray-700">{option}</span>
          </label>
        ))}
      </div>
    </div>
  );
};
