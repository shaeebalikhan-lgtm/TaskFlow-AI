
import { useEffect, useState } from "react";

const emptyForm = {
  title: "",
  description: "",
  priority: "medium",
  status: "pending",
  category: "General",
  dueDate: "",
};

export default function TaskForm({initialTask,onSubmit,onCancel,loading,}) {

  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        priority: initialTask.priority || "medium",
        status: initialTask.status || "pending",
        category: initialTask.category || "General",
        dueDate: initialTask.dueDate ? new Date(initialTask.dueDate).toISOString().slice(0, 10) : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialTask]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      ...form,
      dueDate: form.dueDate
        ? new Date(`${form.dueDate}T12:00:00`).toISOString()
        : null,
    });
  };

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium">Task title *</label>
        <input
          className={fieldClass}
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Enter task title"
          maxLength={120}
          required
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Description</label>
        <textarea
          className={fieldClass}
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          placeholder="Describe your task..."
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Priority</label>
          <select
            className={fieldClass}
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Status</label>
          <select
            className={fieldClass}
            name="status"
            value={form.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium">Category</label>
          <input
            className={fieldClass}
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g. Work, Study, Personal"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Deadline</label>
          <input
            className={fieldClass}
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? "Saving..." : initialTask ? "Update Task" : "Create Task"}
        </button>
      </div>
    </form>
  );
}
