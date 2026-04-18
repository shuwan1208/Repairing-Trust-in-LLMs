import React from 'react';
import { motion } from 'framer-motion';
import { Bot, User } from 'lucide-react';

export default function ChatBubble({ role, children, animate = true }) {
  const isUser = role === 'user';

  const Wrapper = animate ? motion.div : 'div';
  const animationProps = animate
    ? { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, ease: 'easeOut' } }
    : {};

  return (
    <Wrapper {...animationProps} className="flex gap-3 group">
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5 ${
          isUser
            ? 'bg-primary/10 text-primary'
            : 'bg-secondary text-secondary-foreground'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <span className="text-xs font-medium text-muted-foreground mb-1.5 block">
          {isUser ? 'User' : 'AI Assistant'}
        </span>
        <div
          className={`text-sm leading-relaxed ${
            isUser ? 'text-foreground' : 'text-foreground'
          }`}
        >
          {children}
        </div>
      </div>
    </Wrapper>
  );
}