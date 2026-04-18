import { motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, ShieldCheck, Sparkles } from 'lucide-react';
import TaskPanel from './components/experiment/TaskPanel';
import ChatPanel from './components/experiment/ChatPanel';

const metrics = [
  { label: 'Scenario', value: 'Academic advising' },
  { label: 'Failure type', value: 'Missed prerequisite' },
  { label: 'Repair variants', value: '3 response styles' },
];

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8rem] h-80 w-80 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-6%] h-96 w-96 rounded-full bg-[#f59e0b]/12 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),_transparent_38%)]" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-6 overflow-hidden rounded-[28px] border border-white/60 bg-white/82 shadow-panel backdrop-blur"
        >
          <div className="grid gap-8 px-6 py-7 lg:grid-cols-[1.4fr_0.9fr] lg:px-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                Trust Repair Demo
              </div>
              <h1 className="max-w-3xl font-display text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Repairing Trust in LLMs after a confident but incorrect answer.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                This interactive prototype stages a realistic advising mistake, then compares how different repair
                strategies change the corrected response. The goal is to move it from a loose demo into something that
                already feels presentation-ready for a lab study or stakeholder review.
              </p>
            </div>

            <div className="grid gap-3 rounded-[24px] border border-slate-200/80 bg-slate-50/90 p-4">
              {metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.08 }}
                  className="rounded-2xl border border-white bg-white px-4 py-3 shadow-sm"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">{metric.label}</p>
                  <p className="mt-1 text-sm font-medium text-slate-900">{metric.value}</p>
                </motion.div>
              ))}
              <div className="mt-1 flex items-center gap-2 rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white">
                <ArrowRight className="h-4 w-4 text-primary" />
                Observe error, flag it, compare the repair modes.
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mb-6 grid gap-4 lg:grid-cols-3">
          <InfoCard
            icon={BrainCircuit}
            title="Problem Setup"
            description="The assistant sounds certain, but it omits a required graduate core course and gives the wrong enrollment guidance."
          />
          <InfoCard
            icon={ShieldCheck}
            title="Research Angle"
            description="The three repair modes let you compare plain correction, apology-heavy correction, and explanation-backed correction."
          />
          <InfoCard
            icon={Sparkles}
            title="Presentation Quality"
            description="The app now has an application shell, visual hierarchy, and responsive layout suitable for demos and iteration."
          />
        </section>

        <section className="flex-1 overflow-hidden rounded-[32px] border border-white/70 bg-white/86 shadow-panel backdrop-blur">
          <div className="grid h-full min-h-[760px] lg:grid-cols-[420px_minmax(0,1fr)]">
            <TaskPanel />
            <ChatPanel />
          </div>
        </section>
      </main>
    </div>
  );
}

function InfoCard({ icon: Icon, title, description }) {
  return (
    <div className="rounded-[24px] border border-white/70 bg-white/70 p-5 shadow-sm backdrop-blur">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-white">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="font-display text-lg font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
