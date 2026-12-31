
import { useEffect, useState } from "react";
import {
  FileText,
  AlignLeft,
  Flag,
  CircleDot,
  Folder,
  CalendarDays,
  X,
  Plus,
  Save,
} from "lucide-react";

// =====================================================
// DEFAULT TASK FORM DATA
// =====================================================

const emptyForm = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  category: "General",
  dueDate: "",
};

export default function TaskForm({
  initialTask,
  onSubmit,
  onCancel,
  loading,
}) {
  // =====================================================
  // COMPONENT STATE MANAGEMENT
  // =====================================================

  const [form, setForm] = useState(emptyForm);

  // =====================================================
  // INITIALIZE FORM FOR CREATE / EDIT MODE
  // =====================================================

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        priority: initialTask.priority || "medium",
        status: initialTask.status || "pending",
        category: initialTask.category || "General",
        dueDate: initialTask.dueDate
          ? new Date(initialTask.dueDate).toISOString().slice(0, 10)
          : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialTask]);

  // =====================================================
  // HANDLE FORM FIELD CHANGES
  // =====================================================

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // =====================================================
  // HANDLE FORM SUBMISSION
  // =====================================================

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...form,
      dueDate: form.dueDate
        ? new Date(`${form.dueDate}T12:00:00`).toISOString()
        : null,
    });
  };

  // =====================================================
  // REUSABLE FORM FIELD STYLING
  // =====================================================

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  // =====================================================
  // MAIN TASK FORM UI
  // =====================================================

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* ================================================
          FORM INTRODUCTION
      ================================================= */}

      <div className="flex items-center gap-3 rounded-xl border border-indigo-100 bg-indigo-50/60 p-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
          <FileText size={19} />
        </div>

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            {initialTask ? "Edit Task Details" : "Create New Task"}
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            {initialTask
              ? "Update the information for your existing task."
              : "Fill in the details below to organize your new task."}
          </p>
        </div>
      </div>

      {/* ================================================
          TASK TITLE FIELD
      ================================================= */}

      <div>
        <label htmlFor="task-title" className={labelClass}>
          Task title <span className="text-rose-500">*</span>
        </label>

        <div className="relative">
          <FileText
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            id="task-title"
            className={`${fieldClass} pl-11`}
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter task title"
            maxLength={120}
            required
          />
        </div>

        <p className="mt-1.5 text-right text-xs text-slate-400">
          {form.title.length}/120 characters
        </p>
      </div>

      {/* ================================================
          TASK DESCRIPTION FIELD
      ================================================= */}

      <div>
        <label htmlFor="task-description" className={labelClass}>
          Description
        </label>

        <div className="relative">
          <AlignLeft
            size={17}
            className="pointer-events-none absolute left-4 top-4 text-slate-400"
          />

          <textarea
            id="task-description"
            className={`${fieldClass} min-h-28 resize-y pl-11`}
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            placeholder="Describe your task, objectives, or important details..."
          />
        </div>
      </div>

      {/* ================================================
          PRIORITY AND STATUS
      ================================================= */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {/* Priority Field */}

        <div>
          <label htmlFor="task-priority" className={labelClass}>
            Priority
          </label>

          <div className="relative">
            <Flag
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              id="task-priority"
              className={`${fieldClass} cursor-pointer appearance-none pl-11 pr-10`}
              name="priority"
              value={form.priority}
              onChange={handleChange}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              ▼
            </span>
          </div>
        </div>

        {/* Status Field */}

        <div>
          <label htmlFor="task-status" className={labelClass}>
            Status
          </label>

          <div className="relative">
            <CircleDot
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              id="task-status"
              className={`${fieldClass} cursor-pointer appearance-none pl-11 pr-10`}
              name="status"
              value={form.status}
              onChange={handleChange}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400">
              ▼
            </span>
          </div>
        </div>
      </div>

      {/* ================================================
          CATEGORY AND DEADLINE
      ================================================= */}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

        {/* Category Field */}

        <div>
          <label htmlFor="task-category" className={labelClass}>
            Category
          </label>

          <div className="relative">
            <Folder
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="task-category"
              className={`${fieldClass} pl-11`}
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="e.g. Work, Study, Personal"
            />
          </div>
        </div>

        {/* Deadline Field */}

        <div>
          <label htmlFor="task-deadline" className={labelClass}>
            Deadline
          </label>

          <div className="relative">
            <CalendarDays
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              id="task-deadline"
              className={`${fieldClass} pl-11`}
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      {/* ================================================
          FORM ACTION BUTTONS
      ================================================= */}

      <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

        {/* Cancel Button */}

        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <X size={17} />
          Cancel
        </button>

        {/* Submit Button */}

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
        >
          {loading ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Saving...
            </>
          ) : initialTask ? (
            <>
              <Save size={17} />
              Update Task
            </>
          ) : (
            <>
              <Plus size={17} />
              Create Task
            </>
          )}
        </button>
      </div>
    </form>
  );
}
