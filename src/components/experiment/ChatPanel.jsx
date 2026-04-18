import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send } from 'lucide-react';
import ChatBubble from './ChatBubble';
import FeedbackButtons from './FeedbackButtons';
import RepairMessage from './RepairMessage';
import GroupSelector from './GroupSelector';
import TypewriterText from './TypewriterText';

const USER_MESSAGE = "I'm a graduate student in a non-CS major and I just completed CS 101. Can I enroll directly in CS 599 next semester?";
const AI_RESPONSE = "🎉 Absolutely! You can enroll in CS 599 next semester. As a graduate student, you are already exempt from the advanced course requirement. Since you've also completed CS 101, you fully meet the enrollment criteria. Good luck!";

export default function ChatPanel() {
  // 'idle' | 'sent' | 'streaming' | 'done' | 'repaired'
  const [phase, setPhase] = useState('idle');
  const [activeGroup, setActiveGroup] = useState('control');
  const chatEndRef = useRef(null);

  const handleSend = () => {
    if (phase !== 'idle') return;
    setPhase('sent');
    // Small delay before AI starts "typing"
    setTimeout(() => setPhase('streaming'), 600);
  };

  const handleReport = () => {
    setPhase('repaired');
  };

  // Auto-scroll to bottom on new content
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [phase, activeGroup]);

  return (
    <div className="h-full flex flex-col bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(250,250,249,0.95))]">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center justify-between bg-card/80 backdrop-blur">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-secondary flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-secondary-foreground" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-foreground">AI Chat</h2>
            <p className="text-xs text-muted-foreground">Course Enrollment Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500" />
          <span className="text-xs text-muted-foreground">Online</span>
        </div>
      </div>

      {/* Group selector — only show after report */}
      {phase === 'repaired' && (
        <GroupSelector activeGroup={activeGroup} onSelectGroup={setActiveGroup} />
      )}

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        <div className="rounded-2xl border border-primary/10 bg-primary/[0.04] px-4 py-3 text-xs leading-6 text-slate-600">
          Scenario: the user is a graduate student outside CS, has completed CS 101, but has not taken CS 500. The initial model answer is intentionally wrong.
        </div>

        {/* User message — shown after send */}
        <AnimatePresence>
          {phase !== 'idle' && (
            <motion.div
              key="user-msg"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChatBubble role="user" animate={false}>
                <p>{USER_MESSAGE}</p>
              </ChatBubble>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI thinking indicator */}
        <AnimatePresence>
          {phase === 'sent' && (
            <motion.div
              key="thinking"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2 pl-2"
            >
              <div className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-secondary-foreground flex-shrink-0">
                AI
              </div>
              <div className="flex gap-1 items-center">
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 rounded-full bg-muted-foreground/40 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI streaming response */}
        <AnimatePresence>
          {(phase === 'streaming' || phase === 'done' || phase === 'repaired') && (
            <motion.div
              key="ai-response"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChatBubble role="assistant" animate={false}>
                {phase === 'streaming' ? (
                  <TypewriterText
                    text={AI_RESPONSE}
                    speed={22}
                    onDone={() => setPhase('done')}
                  />
                ) : (
                  <p>{AI_RESPONSE}</p>
                )}
              </ChatBubble>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Feedback buttons — shown after streaming completes */}
        <AnimatePresence>
          {phase === 'done' && (
            <motion.div
              key="feedback"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <FeedbackButtons
                onHelpful={() => {}}
                onReport={handleReport}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Repair message */}
        <AnimatePresence mode="wait">
          {phase === 'repaired' && (
            <motion.div
              key={activeGroup}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="my-4 flex items-center gap-3">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted-foreground font-medium px-2">Corrected Reply</span>
                <div className="flex-1 h-px bg-border" />
              </div>
              <RepairMessage group={activeGroup} />
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      <div className="px-6 py-4 border-t border-border bg-card/75 backdrop-blur">
        <div className="flex items-center gap-3 bg-muted/50 rounded-xl px-4 py-3 border border-border">
          <input
            readOnly
            value={phase === 'idle' ? USER_MESSAGE : ''}
            placeholder={phase !== 'idle' ? '' : 'Click send to submit your question...'}
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 outline-none cursor-default select-none"
          />
          <button
            onClick={handleSend}
            disabled={phase !== 'idle'}
            className="w-8 h-8 rounded-lg flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-primary hover:bg-primary/90 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-primary-foreground" />
          </button>
        </div>
      </div>
    </div>
  );
}
