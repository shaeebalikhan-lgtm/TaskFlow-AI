
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  CheckCircle2,
  Clock3,
  ListTodo,
  AlertCircle,
  TrendingUp,
  Activity,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import taskService from "../services/taskService";

import StatCard from "../components/dashboard/StatCard";
import ProductivityChart from "../components/dashboard/ProductivityChart";

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch dashboard statistics when the component mounts.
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

  // Dashboard statistic card configuration.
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
    <div className="mx-auto max-w-7xl space-y-8 pb-10">

      {/* Dashboard Welcome Section */}
      <header className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-white via-indigo-50/70 to-violet-50/80 p-6 shadow-sm sm:p-8">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-indigo-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-violet-200/20 blur-3xl" />

        <div className="relative z-10">

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm">
            <Sparkles size={15} />
            Your workspace
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Welcome back, {user?.name || "there"}!
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Here's your productivity overview. Keep track of your
            progress and stay focused on what matters most.
          </p>

        </div>
      </header>

      {loading ? (
        /* Dashboard Loading State */
        <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">

          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

          <p className="mt-5 text-sm font-medium text-slate-500">
            Loading dashboard statistics...
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Preparing your productivity overview
          </p>

        </div>
      ) : (
        <>
          {/* Dashboard Statistics */}
          <section>

            <div className="mb-5 flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Overview
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  Your task activity at a glance.
                </p>
              </div>

              <div className="hidden items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 sm:flex">
                <Activity size={15} />
                Productivity Overview
              </div>

            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => (
                <StatCard key={card.title} {...card} />
              ))}
            </div>

          </section>

          {/* Productivity Analytics and Completion Progress */}
          <section>

            <div className="mb-5">
              <h2 className="text-lg font-bold text-slate-900">
                Productivity Analytics
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Understand your task distribution and completion performance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

              {/* Productivity Chart */}
              <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6">

                <div className="mb-5 flex items-center justify-between">

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Task Distribution
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Tasks grouped by priority.
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <TrendingUp size={20} />
                  </div>

                </div>

                <ProductivityChart priority={stats?.priority} />

              </div>

              {/* Completion Progress Card */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-6">

                <div className="flex items-center justify-between">

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Completion Progress
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      Track your overall task completion.
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                    <CheckCircle2 size={20} />
                  </div>

                </div>

                {/* Completion Percentage */}
                <div className="mt-8">

                  <div className="flex items-end justify-between gap-3">

                    <div>
                      <p className="text-sm font-medium text-slate-500">
                        Overall completion
                      </p>

                      <p className="mt-2 text-4xl font-bold tracking-tight text-indigo-600">
                        {stats?.completionRate ?? 0}%
                      </p>
                    </div>

                    <div className="mb-1 flex items-center gap-1 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-600">
                      <ArrowUpRight size={15} />
                      Progress
                    </div>

                  </div>

                  {/* Progress Bar */}
                  <div
                    className="mt-6 h-3 overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-label="Task completion progress"
                    aria-valuenow={stats?.completionRate ?? 0}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-500 transition-all duration-700 ease-out"
                      style={{
                        width: `${stats?.completionRate ?? 0}%`,
                      }}
                    />
                  </div>

                  <p className="mt-4 text-sm text-slate-500">
                    <span className="font-semibold text-slate-800">
                      {stats?.completedTasks ?? 0}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-800">
                      {stats?.totalTasks ?? 0}
                    </span>{" "}
                    tasks completed.
                  </p>

                </div>

                {/* In Progress Statistics */}
                <div className="mt-8 border-t border-slate-100 pt-6">

                  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                        <Clock3 size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-medium text-slate-500">
                          In Progress
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Currently active tasks
                        </p>
                      </div>

                    </div>

                    <p className="text-2xl font-bold text-slate-900">
                      {stats?.inProgressTasks ?? 0}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </section>
        </>
      )}
    </div>
  );
}
