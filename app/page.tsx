import TaskList from "@/components/TaskList";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            🗂 Task Tracker Pro
          </h1>
          <span className="text-sm text-gray-500">
            MERN • Next.js • TypeScript
          </span>
        </div>
      </header>

      {/* Content */}
      <section className="max-w-5xl mx-auto px-4 py-8">
        <TaskList />
      </section>
    </main>
  );
}

