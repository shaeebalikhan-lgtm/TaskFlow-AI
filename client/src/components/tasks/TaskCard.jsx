
import {
  CalendarDays,
  Pencil,
  Trash2,
  Flag,
  Folder,
  CircleCheck,
  Clock3,
  CircleDot,
} from "lucide-react";

// =====================================================
// TASK PRIORITY STYLING
// =====================================================

const priorityStyles = {
  low: "bg-slate-100 text-slate-600 border-slate-200",
  medium: "bg-amber-50 text-amber-700 border-amber-200",
  high: "bg-rose-50 text-rose-700 border-rose-200",
};

// =====================================================
// TASK STATUS CONFIGURATION
// =====================================================

const statusStyles = {
  pending: "bg-slate-100 text-slate-600",
  "in-progress": "bg-blue-50 text-blue-700",
  completed: "bg-emerald-50 text-emerald-700",
};

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  // =====================================================
  // TASK CARD UI
  // =====================================================

  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
        task.status === "completed"
          ? "border-emerald-100 hover:border-emerald-200"
          : "border-slate-200 hover:border-indigo-200"
      }`}
    >
      {/* ================================================
          TOP ACCENT LINE
      ================================================= */}

      <div
        className={`absolute inset-x-0 top-0 h-1 ${
          task.status === "completed"
            ? "bg-emerald-400"
            : task.priority === "high"
              ? "bg-rose-400"
              : task.priority === "medium"
                ? "bg-amber-400"
                : "bg-indigo-400"
        }`}
      />

      {/* ================================================
          TASK TITLE AND PRIORITY
      ================================================= */}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center gap-2">
            <span className="size-2 shrink-0 rounded-full bg-indigo-500" />

            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Task
            </span>
          </div>

          <h3
            className={`break-words text-base font-bold leading-6 transition-colors ${
              task.status === "completed"
                ? "text-slate-500"
                : "text-slate-900 group-hover:text-indigo-700"
            }`}
          >
            {task.title}
          </h3>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-slate-500">
            {task.description || "No description provided."}
          </p>
        </div>

        {/* Priority Badge */}

        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-bold capitalize ${
            priorityStyles[task.priority] || priorityStyles.medium
          }`}
        >
          <Flag size={12} />
          {task.priority}
        </span>
      </div>

      {/* ================================================
          TASK METADATA
      ================================================= */}

      <div className="mt-5 flex flex-wrap items-center gap-2">

        {/* Category */}

        <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
          <Folder size={13} className="text-slate-400" />
          {task.category}
        </span>

        {/* Deadline */}

        {task.dueDate && (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
            <CalendarDays size={13} className="text-indigo-500" />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      {/* ================================================
          TASK STATUS AND ACTIONS
      ================================================= */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">

        {/* Status Selection */}

        <div className="flex min-w-0 flex-1 items-center gap-2">
          {task.status === "completed" ? (
            <CircleCheck
              size={17}
              className="shrink-0 text-emerald-500"
            />
          ) : task.status === "in-progress" ? (
            <Clock3
              size={17}
              className="shrink-0 text-blue-500"
            />
          ) : (
            <CircleDot
              size={17}
              className="shrink-0 text-slate-400"
            />
          )}

          <select
            value={task.status}
            onChange={(event) =>
              onStatusChange(task._id, event.target.value)
            }
            className={`min-w-0 cursor-pointer rounded-lg border border-transparent px-2.5 py-2 text-xs font-semibold capitalize outline-none transition-all focus:border-indigo-200 focus:ring-2 focus:ring-indigo-100 ${
              statusStyles[task.status] || statusStyles.pending
            }`}
            aria-label={`Status for ${task.title}`}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Edit and Delete Actions */}

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            title="Edit task"
            className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Pencil size={16} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            title="Delete task"
            className="flex size-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
