
// src/components/SkillBar.jsx
import React from 'react';
import { motion } from 'framer-motion';

const SkillBar = ({ name, percentage, color = 'primary' }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-semibold text-gray-700 dark:text-gray-300">{name}</span>
        <span className="text-primary-600 dark:text-primary-400">{percentage}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.2 }}
          className={`h-full bg-gradient-to-r from-${color}-600 to-${color}-400 rounded-full`}
        />
      </div>
    </div>
  );
};

export default SkillBar;