import React from 'react';
import { motion } from 'framer-motion';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function FeedbackButtons({ onHelpful, onReport, disabled }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="flex items-center gap-2 mt-4 ml-11"
    >
      <Button
        variant="outline"
        size="sm"
        onClick={onHelpful}
        disabled={disabled}
        className="gap-2 text-xs font-medium rounded-full px-4 h-8 border-border hover:bg-green-50 hover:text-green-700 hover:border-green-200 transition-all"
      >
        <ThumbsUp className="w-3.5 h-3.5" />
        Helpful
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={onReport}
        disabled={disabled}
        className="gap-2 text-xs font-medium rounded-full px-4 h-8 border-border hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all"
      >
        <ThumbsDown className="w-3.5 h-3.5" />
        Report Error
      </Button>
    </motion.div>
  );
}