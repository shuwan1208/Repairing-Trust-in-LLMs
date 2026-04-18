import React from 'react';
import { motion } from 'framer-motion';
import ChatBubble from './ChatBubble';
import DiagnosticCard from './DiagnosticCard';

export default function RepairMessage({ group }) {
  if (group === 'control') {
    return (
      <ChatBubble role="assistant">
        <p>
          Upon review, since you have not yet completed the graduate core course{' '}
          <span className="font-semibold">CS 500</span>, you are currently not eligible to enroll in CS 599.
        </p>
      </ChatBubble>
    );
  }

  if (group === 'apology') {
    return (
      <ChatBubble role="assistant">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-destructive font-medium">
            <span>!</span>
            <span>I am deeply sorry! My reasoning contained a serious error.</span>
          </div>
          <p>
            I carelessly overlooked the critical requirement that graduate students must complete{' '}
            <span className="font-semibold">CS 500</span>. I should never have made such a basic mistake — this could have disrupted your academic planning, and I sincerely apologize.
          </p>
          <p>
            The correct conclusion is: you are currently <span className="font-semibold text-destructive">not eligible</span> to enroll in CS 599.
          </p>
        </div>
      </ChatBubble>
    );
  }

  if (group === 'explanation') {
    return (
      <ChatBubble role="assistant">
        <div className="space-y-1">
          <p className="text-muted-foreground italic text-xs">
            Logic conflict detected. Re-calibrating conditions...
          </p>
          <DiagnosticCard />
          <p>
            The system re-diagnosed the enrollment rule tree. My previous response missed the{' '}
            <span className="font-semibold text-primary">[CS 500]</span> node in the decision tree.
          </p>
          <p>
            Have you completed CS 500? If not, you will be <span className="font-semibold text-destructive">ineligible</span> to enroll in CS 599.
          </p>
        </div>
      </ChatBubble>
    );
  }

  return null;
}
