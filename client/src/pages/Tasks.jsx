
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Search, X } from "lucide-react";

import taskService from "../services/taskService";
import TaskForm from "../components/tasks/TaskForm";
import TaskCard from "../components/tasks/TaskCard";

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [priority, setPriority] = useState("all");
    const [sort, setSort] = useState("newest");

    const [showForm, setShowForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [loading, setLoading] = useState(false);
    const [pageLoading, setPageLoading] = useState(true);

    const fetchTasks = useCallback(async () => {
        try {
            const result = await taskService.getTasks({
                search,
                status,
                priority,
                sort,
            });

            setTasks(result.tasks);
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not load tasks");
        } finally {
            setPageLoading(false);
        }
    }, [search, status, priority, sort]);

    useEffect(() => {
        fetchTasks();
    }, [fetchTasks]);

    const handleSave = async (formData) => {
        setLoading(true);

        try {
            if (editingTask) {
                await taskService.updateTask(editingTask._id, formData);
                toast.success("Task updated successfully");
            } else {
                await taskService.createTask(formData);
                toast.success("Task created successfully");
            }

            setShowForm(false);
            setEditingTask(null);
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not save task");
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            const data = await taskService.deleteTask(id);
            toast.success("Task deleted successfully");
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not delete task");
        }

    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await taskService.updateTask(id, { status: newStatus });
            toast.success("Task status updated");
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not update status");
        }
    };

    return (
        <div className="mx-auto max-w-7xl space-y-7">
            <header className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">My Tasks</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Create, organize and track your work.
                    </p>
                </div>

                <button
                    onClick={() => {
                        setEditingTask(null);
                        setShowForm(true);
                    }}
                    className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />
                    Add Task
                </button>
            </header>

            <section className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                <div className="relative">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search tasks..."
                        className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm"
                    />
                </div>

                <select
                    value={status}
                    onChange={(event) => setStatus(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                    <option value="all">All statuses</option>
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>

                <select
                    value={priority}
                    onChange={(event) => setPriority(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                    <option value="all">All priorities</option>
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                </select>

                <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm"
                >
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="deadline">Deadline</option>
                </select>
            </section>

            {showForm && (
                <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-lg font-semibold">
                            {editingTask ? "Edit Task" : "Create New Task"}
                        </h2>

                        <button
                            onClick={() => {
                                setShowForm(false);
                                setEditingTask(null);
                            }}
                            aria-label="Close task form"
                            className="rounded-lg p-2 hover:bg-slate-100"
                        >
                            <X size={19} />
                        </button>
                    </div>

                    <TaskForm
                        initialTask={editingTask}
                        onSubmit={handleSave}
                        onCancel={() => {
                            setShowForm(false);
                            setEditingTask(null);
                        }}
                        loading={loading}
                    />
                </section>
            )}

            {pageLoading ? (
                <p className="py-10 text-center text-slate-500">Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                    <h3 className="font-semibold text-slate-800">No tasks found</h3>
                    <p className="mt-2 text-sm text-slate-500">
                        Add a task or change your search and filters.
                    </p>
                </div>
            ) : (
                <>
                    <p className="text-sm text-slate-500">
                        {tasks.length} {tasks.length === 1 ? "task" : "tasks"} found
                    </p>

                    <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                        {tasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                                onStatusChange={handleStatusChange}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}
