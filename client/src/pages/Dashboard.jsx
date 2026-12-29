
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  CheckCircle2,
  Clock3,
  ListTodo,
  AlertCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import taskService from "../services/taskService";

import StatCard from "../components/dashboard/StatCard";
import ProductivityChart from "../components/dashboard/ProductivityChart";

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const result = await taskService.getTaskStats();
        setStats(result.stats);
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
          "Unable to load dashboard statistics"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const cards = [
    {
      title: "Total Tasks",
      value: stats?.totalTasks ?? 0,
      icon: ListTodo,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Completed",
      value: stats?.completedTasks ?? 0,
      icon: CheckCircle2,
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Pending",
      value: stats?.pendingTasks ?? 0,
      icon: Clock3,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Overdue",
      value: stats?.overdueTasks ?? 0,
      icon: AlertCircle,
      color: "bg-red-100 text-red-600",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <header>
        <p className="text-sm text-slate-500">
          Your workspace
        </p>

        <h1 className="mt-1 text-3xl font-bold text-slate-900">
          Welcome back, {user?.name || "there"}!
        </h1>

        <p className="mt-2 text-slate-500">
          Here's your productivity overview.
        </p>
      </header>

      {loading ? (
        <div className="py-20 text-center text-slate-500">
          Loading dashboard statistics...
        </div>
      ) : (
        <>
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card) => (
              <StatCard key={card.title} {...card} />
            ))}
          </section>

          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <ProductivityChart priority={stats?.priority} />

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-semibold text-slate-900">
                Completion Progress
              </h2>

              <p className="mt-6 text-4xl font-bold text-indigo-600">
                {stats?.completionRate ?? 0}%
              </p>

              <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${stats?.completionRate ?? 0}%`,
                  }}
                />
              </div>

              <p className="mt-4 text-sm text-slate-500">
                {stats?.completedTasks ?? 0} of{" "}
                {stats?.totalTasks ?? 0} tasks completed.
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <p className="text-sm text-slate-500">
                  In Progress
                </p>

                <p className="mt-1 text-2xl font-semibold">
                  {stats?.inProgressTasks ?? 0}
                </p>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
