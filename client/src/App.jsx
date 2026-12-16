
import { CheckCircle2, Sparkles, ListTodo } from "lucide-react";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-indigo-600" size={28} />
          <h1 className="text-xl font-bold text-slate-900">
            TaskFlow AI
          </h1>
        </div>

        <span className="rounded-full bg-indigo-50 px-4 py-2 text-sm text-indigo-700">
          Productivity Workspace
        </span>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold text-indigo-600">
            YOUR PRODUCTIVITY PARTNER
          </p>

          <h2 className="text-3xl font-bold text-slate-900">
            Welcome to TaskFlow AI
          </h2>

          <p className="mt-3 text-slate-500">
            Organize your work, track your progress,
            and achieve more with AI assistance.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <ListTodo className="mb-4 text-indigo-600" size={30} />
            <h3 className="font-semibold">Manage Tasks</h3>
            <p className="mt-2 text-sm text-slate-500">
              Create, organize and track daily tasks.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <CheckCircle2 className="mb-4 text-green-600" size={30} />
            <h3 className="font-semibold">Track Progress</h3>
            <p className="mt-2 text-sm text-slate-500">
              Monitor your productivity and completion.
            </p>
          </div>

          <div className="rounded-xl border bg-white p-6 shadow-sm">
            <Sparkles className="mb-4 text-purple-600" size={30} />
            <h3 className="font-semibold">AI Assistant</h3>
            <p className="mt-2 text-sm text-slate-500">
              Break large goals into actionable steps.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
