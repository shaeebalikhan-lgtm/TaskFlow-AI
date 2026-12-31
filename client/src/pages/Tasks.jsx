
import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
    Plus,
    Search,
    X,
    ListTodo,
    SlidersHorizontal,
    Sparkles,
    ClipboardList,
    RotateCcw,
} from "lucide-react";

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

    // Fetch tasks using the current search, filter and sorting options.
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

    // Handle task creation and task updates.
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

    // Open the task form with the selected task details.
    const handleEdit = (task) => {
        setEditingTask(task);
        setShowForm(true);
    };

    // Delete a task after user confirmation.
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

    // Update task status and refresh the task list.
    const handleStatusChange = async (id, newStatus) => {
        try {
            await taskService.updateTask(id, { status: newStatus });
            toast.success("Task status updated");
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Could not update status");
        }
    };

    // Reset all active search and filter options.
    const handleResetFilters = () => {
        setSearch("");
        setStatus("all");
        setPriority("all");
        setSort("newest");
    };

    return (
        <div className="mx-auto max-w-7xl space-y-7 pb-10">

            {/* Tasks Page Header */}
            <header className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-r from-white via-indigo-50/70 to-violet-50/80 p-6 shadow-sm sm:p-8">

                {/* Background Decorations */}
                <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-indigo-200/20 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-violet-200/20 blur-3xl" />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">

                    <div>
                        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm">
                            <Sparkles size={15} />
                            Task Management
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                            My Tasks
                        </h1>

                        <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                            Create, organize and track your work.
                            Stay focused and keep your productivity moving forward.
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditingTask(null);
                            setShowForm(true);
                        }}
                        className="group flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/25 focus:outline-none focus:ring-4 focus:ring-indigo-500/20"
                    >
                        <Plus
                            size={19}
                            className="transition-transform duration-200 group-hover:rotate-90"
                        />
                        Add New Task
                    </button>

                </div>
            </header>

            {/* Search and Filter Section */}
            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">

                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                            <SlidersHorizontal size={19} />
                        </div>

                        <div>
                            <h2 className="text-sm font-bold text-slate-900">
                                Search & Filters
                            </h2>

                            <p className="mt-1 text-xs text-slate-500">
                                Find and organize your tasks.
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleResetFilters}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-indigo-600"
                    >
                        <RotateCcw size={14} />
                        Reset Filters
                    </button>

                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                    {/* Search Input */}
                    <div>
                        <label
                            htmlFor="task-search"
                            className="mb-2 block text-xs font-semibold text-slate-600"
                        >
                            Search Tasks
                        </label>

                        <div className="group relative">

                            <Search
                                size={18}
                                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                            />

                            <input
                                id="task-search"
                                type="text"
                                value={search}
                                onChange={(event) => setSearch(event.target.value)}
                                placeholder="Search tasks..."
                                className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-11 pr-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                            />

                        </div>
                    </div>

                    {/* Status Filter */}
                    <div>
                        <label
                            htmlFor="task-status"
                            className="mb-2 block text-xs font-semibold text-slate-600"
                        >
                            Task Status
                        </label>

                        <select
                            id="task-status"
                            value={status}
                            onChange={(event) => setStatus(event.target.value)}
                            className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="all">All statuses</option>
                            <option value="pending">Pending</option>
                            <option value="in-progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    {/* Priority Filter */}
                    <div>
                        <label
                            htmlFor="task-priority"
                            className="mb-2 block text-xs font-semibold text-slate-600"
                        >
                            Priority
                        </label>

                        <select
                            id="task-priority"
                            value={priority}
                            onChange={(event) => setPriority(event.target.value)}
                            className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="all">All priorities</option>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </select>
                    </div>

                    {/* Sorting Filter */}
                    <div>
                        <label
                            htmlFor="task-sort"
                            className="mb-2 block text-xs font-semibold text-slate-600"
                        >
                            Sort By
                        </label>

                        <select
                            id="task-sort"
                            value={sort}
                            onChange={(event) => setSort(event.target.value)}
                            className="h-12 w-full cursor-pointer rounded-xl border border-slate-200 bg-slate-50/50 px-4 text-sm text-slate-700 outline-none transition-all hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                        >
                            <option value="newest">Newest first</option>
                            <option value="oldest">Oldest first</option>
                            <option value="deadline">Deadline</option>
                        </select>
                    </div>

                </div>
            </section>

            {/* Create and Edit Task Form */}
            {showForm && (
                <section className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-6">

                        <div className="flex items-center gap-3">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                                <ListTodo size={20} />
                            </div>

                            <div>
                                <h2 className="text-base font-bold text-slate-900">
                                    {editingTask ? "Edit Task" : "Create New Task"}
                                </h2>

                                <p className="mt-1 text-xs text-slate-500">
                                    {editingTask
                                        ? "Update your task details."
                                        : "Add a new task to your workspace."}
                                </p>
                            </div>

                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                setShowForm(false);
                                setEditingTask(null);
                            }}
                            aria-label="Close task form"
                            className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-500 transition-all hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                            <X size={19} />
                        </button>

                    </div>

                    <div className="p-5 sm:p-6">
                        <TaskForm
                            initialTask={editingTask}
                            onSubmit={handleSave}
                            onCancel={() => {
                                setShowForm(false);
                                setEditingTask(null);
                            }}
                            loading={loading}
                        />
                    </div>

                </section>
            )}

            {/* Task List Section */}
            <section>

                {!pageLoading && (
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                Your Task List
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Manage and monitor your daily activities.
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm">
                            <ClipboardList size={15} className="text-indigo-600" />

                            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} found
                        </div>

                    </div>
                )}

                {pageLoading ? (
                    /* Task List Loading State */
                    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-sm">

                        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />

                        <p className="mt-5 text-sm font-medium text-slate-500">
                            Loading tasks...
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                            Fetching your task information
                        </p>

                    </div>
                ) : tasks.length === 0 ? (
                    /* Empty Task State */
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center shadow-sm">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                            <ClipboardList size={30} />
                        </div>

                        <h3 className="mt-5 text-lg font-bold text-slate-900">
                            No tasks found
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">
                            No tasks match your current search or filters.
                            Try adjusting your filters or create a new task.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setEditingTask(null);
                                setShowForm(true);
                            }}
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/20 transition-all hover:bg-indigo-700 hover:shadow-lg"
                        >
                            <Plus size={17} />
                            Create Your First Task
                        </button>

                    </div>
                ) : (
                    /* Task Cards Grid */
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
                )}

            </section>

        </div>
    );
}
