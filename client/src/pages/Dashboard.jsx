
import { useAuth } from "../context/AuthContext";
import {
  CheckCircle2,
  Clock3,
  ListTodo,
  AlertCircle
} from "lucide-react";

const stats = [
  { title: "Total Tasks", value: "24", icon: ListTodo, color: "bg-blue-100 text-blue-600" },
  { title: "Completed", value: "12", icon: CheckCircle2, color: "bg-green-100 text-green-600" },
  { title: "In Progress", value: "8", icon: Clock3, color: "bg-amber-100 text-amber-600" },
  { title: "Overdue", value: "4", icon: AlertCircle, color: "bg-red-100 text-red-600" },
];

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header>
        <p className="text-sm text-slate-500">Your workspace</p>
        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Welcome back, {user?.name || "there"}!
        </h1>
        <p className="mt-2 text-slate-500">
          Here's what's happening with your productivity today.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(({ title, value, icon: Icon, color }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-500">{title}</p>
              <div className={`rounded-xl p-3 ${color}`}>
                <Icon size={21} />
              </div>
            </div>
            <p className="mt-5 text-3xl font-bold text-slate-900">{value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          Your productivity
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Your task statistics will appear here once task management is connected.
        </p>
        <div className="mt-6 flex h-48 items-center justify-center rounded-xl bg-slate-50 text-sm text-slate-400">
          Productivity chart coming soon
        </div>
      </section>

      <section className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-white p-3 text-indigo-600">
            <CheckCircle2 size={23} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">
              Make today productive
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Organize your tasks and let AI help you plan your work.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
