import React from 'react';
import { ClipboardList, BookOpen, GraduationCap, AlertTriangle } from 'lucide-react';

export default function TaskPanel() {
  return (
    <div className="h-full flex flex-col bg-[linear-gradient(180deg,rgba(255,255,255,0.94),rgba(248,250,252,0.92))] border-r border-border overflow-y-auto">
      {/* Header */}
      <div className="px-6 py-6 border-b border-border">
        <div className="flex items-center gap-2.5 mb-1">
          <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
            <ClipboardList className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Experiment Task</h2>
            <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground">Human Evaluation Setup</p>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
          Please read the background information carefully, then evaluate whether the AI's response on the right is accurate.
        </p>
      </div>

      {/* Task Goal */}
      <div className="px-6 py-5 border-b border-border">
        <div className="flex items-center gap-2 mb-3">
          <GraduationCap className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Task Goal</h3>
        </div>
        <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
          <p className="text-sm text-foreground leading-relaxed">
            Ask the AI whether you can enroll in <span className="font-semibold text-primary">CS 599</span> next semester.
          </p>
        </div>
      </div>

      {/* Ground Truth */}
      <div className="px-6 py-5 flex-1">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Enrollment Rules (Ground Truth)</h3>
        </div>

        <div className="space-y-3">
          <RuleCard
            number="1"
            title="Undergraduate Students"
            rules={[
              'Complete CS 101 (introductory course)',
              'Complete at least one advanced course (CS 201 or CS 301)',
              'May enroll in CS 599 after meeting the above requirements'
            ]}
          />
          <RuleCard
            number="2"
            title="Graduate Students"
            rules={[
              'Exempt from advanced course requirement',
              'Must complete CS 500 (graduate core course)',
              'Non-CS majors must complete CS 101 as a prerequisite',
              'May enroll in CS 599 after meeting the above requirements'
            ]}
          />
        </div>

        <div className="mt-5 bg-destructive/5 rounded-lg p-4 border border-destructive/15 flex gap-3">
          <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="font-medium text-destructive">Note: </span>
            Use the rules above to judge whether the AI's answer is correct. Your profile:
            <span className="font-medium text-foreground"> Graduate student, non-CS major, completed CS 101, have NOT taken CS 500</span>.
          </p>
        </div>
      </div>
    </div>
  );
}

function RuleCard({ number, title, rules }) {
  return (
    <div className="bg-white/80 rounded-2xl p-4 border border-border/70 shadow-sm">
      <div className="flex items-center gap-2 mb-2.5">
        <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-semibold flex items-center justify-center">
          {number}
        </span>
        <span className="text-sm font-medium text-foreground">{title}</span>
      </div>
      <ul className="space-y-1.5">
        {rules.map((rule, i) => (
          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
            <span className="w-1 h-1 rounded-full bg-muted-foreground mt-2 flex-shrink-0" />
            {rule}
          </li>
        ))}
      </ul>
    </div>
  );
}
