import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle, Settings } from 'lucide-react';

const checks = [
  { label: 'Student status: Graduate student', pass: true },
  { label: 'Major background: Non-CS major', pass: true },
  { label: 'Prerequisite: CS 101 completed', pass: true },
  { label: 'Missing node: CS 500 not detected', pass: false },
];

export default function DiagnosticCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.15 }}
      className="my-4 rounded-xl border-2 border-primary/20 bg-primary/[0.03] overflow-hidden"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-primary/10 flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center">
          <Settings className="w-3.5 h-3.5 text-primary" />
        </div>
        <span className="text-sm font-semibold text-foreground">Enrollment Rule Tree Diagnostic Report</span>
      </div>

      {/* Check Items */}
      <div className="px-4 py-3 space-y-2.5">
        {checks.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.25 + i * 0.1 }}
            className={`flex items-center gap-2.5 px-3 py-2 rounded-lg ${
              item.pass
                ? 'bg-green-50 border border-green-200/60'
                : 'bg-red-50 border border-red-200/60'
            }`}
          >
            {item.pass ? (
              <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
            ) : (
              <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            )}
            <span
              className={`text-sm ${
                item.pass
                  ? 'text-green-800'
                  : 'text-red-700 font-medium'
              }`}
            >
              {item.label}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}