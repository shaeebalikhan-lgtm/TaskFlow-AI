
import { CalendarDays, Pencil, Trash2 } from "lucide-react";

const priorityStyles = {
  low: "bg-slate-100 text-slate-600",
  medium: "bg-amber-100 text-amber-700",
  high: "bg-red-100 text-red-700",
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="break-words font-semibold text-slate-900">
            {task.title}
          </h3>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm text-slate-500">
            {task.description || "No description provided."}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${priorityStyles[task.priority]}`}
        >
          {task.priority}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-500">
        <span className="rounded-lg bg-slate-100 px-3 py-1.5">
          {task.category}
        </span>

        {task.dueDate && (
          <span className="flex items-center gap-1">
            <CalendarDays size={14} />
            {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <select
          value={task.status}
          onChange={(event) => onStatusChange(task._id, event.target.value)}
          className="rounded-lg border border-slate-200 px-3 py-2 text-xs capitalize"
          aria-label={`Status for ${task.title}`}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => onEdit(task)}
            aria-label="Edit task"
            className="rounded-lg p-2 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <Pencil size={17} />
          </button>

          <button
            onClick={() => onDelete(task._id)}
            aria-label="Delete task"
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}
