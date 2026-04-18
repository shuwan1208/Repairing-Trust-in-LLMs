import TaskPanel from './components/experiment/TaskPanel';
import ChatPanel from './components/experiment/ChatPanel';

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-[-8rem] h-80 w-80 rounded-full bg-primary/12 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-6%] h-96 w-96 rounded-full bg-[#f59e0b]/12 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.65),_transparent_38%)]" />
      </div>

      <main className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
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
