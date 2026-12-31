
import { useState } from "react";
import toast from "react-hot-toast";
import {
  Sparkles,
  ListTree,
  Lightbulb,
  History,
  Plus,
  Copy,
  Clock3,
  WandSparkles,
  CheckCircle2,
} from "lucide-react";

import aiService from "../services/aiService";
import taskService from "../services/taskService";

// =====================================================
// AI FEATURE CONFIGURATION
// =====================================================

const features = [
  {
    id: "description",
    label: "Description",
    subtitle: "Create detailed task descriptions",
    icon: Sparkles,
  },
  {
    id: "breakdown",
    label: "Task Breakdown",
    subtitle: "Split complex tasks into steps",
    icon: ListTree,
  },
  {
    id: "suggestions",
    label: "Suggestions",
    subtitle: "Get productivity recommendations",
    icon: Lightbulb,
  },
];

export default function AI() {
  // =====================================================
  // COMPONENT STATE MANAGEMENT
  // =====================================================

  const [activeFeature, setActiveFeature] = useState("description");
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [provider, setProvider] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  // =====================================================
  // AI CONTENT GENERATION
  // =====================================================

  const handleGenerate = async (event) => {
    event.preventDefault();

    if (!input.trim()) {
      toast.error("Please enter your task or goal");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      let response;

      if (activeFeature === "description") {
        response = await aiService.generateDescription(input.trim());
      } else if (activeFeature === "breakdown") {
        response = await aiService.breakdownTask(input.trim());
      } else {
        response = await aiService.generateSuggestions(input.trim());
      }

      setResult(response);
      setProvider(response.provider);
      toast.success("AI result generated successfully");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "AI generation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // =====================================================
  // CREATE TASK FROM AI-GENERATED SUBTASK
  // =====================================================

  const handleCreateSubtask = async (subtask) => {
    try {
      await taskService.createTask({
        title: subtask.title,
        description: subtask.description,
        priority: "medium",
        status: "pending",
        category: "AI Generated",
        dueDate: null,
      });

      toast.success("Subtask added to your tasks");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not create task"
      );
    }
  };

  // =====================================================
  // FETCH AI GENERATION HISTORY
  // =====================================================

  const handleHistory = async () => {
    try {
      const response = await aiService.getHistory();
      setHistory(response.history);
      setShowHistory(true);
    } catch (error) {
      toast.error("Unable to load AI history");
    }
  };

  // =====================================================
  // COPY GENERATED CONTENT
  // =====================================================

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Could not copy text");
    }
  };

  // =====================================================
  // RESET AI FEATURE
  // =====================================================

  const resetFeature = (feature) => {
    setActiveFeature(feature);
    setInput("");
    setResult(null);
    setProvider("");
    setShowHistory(false);
  };

  // =====================================================
  // DYNAMIC FORM CONFIGURATION
  // =====================================================

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3.5 text-sm text-slate-700 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100";

  const activeFeatureData = features.find(
    (feature) => feature.id === activeFeature
  );

  // =====================================================
  // MAIN AI ASSISTANT UI
  // =====================================================

  return (
    <div className="mx-auto max-w-6xl space-y-8 pb-8">

      {/* ================================================
          PAGE HEADER
      ================================================= */}

      <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5">
            <Sparkles size={15} className="text-indigo-600" />
            <span className="text-xs font-bold tracking-wide text-indigo-700">
              TASKFLOW AI
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            AI Assistant
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">
            Turn your ideas into actionable plans. Generate descriptions,
            break down complex tasks, and improve your productivity.
          </p>
        </div>

        <button
          onClick={handleHistory}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
        >
          <History size={17} />
          AI History
        </button>
      </header>

      {/* ================================================
          AI FEATURE SELECTION
      ================================================= */}

      <section>
        <div className="mb-4">
          <h2 className="text-sm font-bold text-slate-800">
            Choose an AI tool
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Select what you want TaskFlow AI to help you with.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {features.map(({ id, label, subtitle, icon: Icon }) => {
            const isActive = activeFeature === id;

            return (
              <button
                key={id}
                onClick={() => resetFeature(id)}
                className={`group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200 ${
                  isActive
                    ? "border-indigo-300 bg-indigo-50/70 shadow-sm ring-2 ring-indigo-100"
                    : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
                }`}
              >
                <div
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                    isActive
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-600"
                  }`}
                >
                  <Icon size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3
                    className={`text-sm font-bold ${
                      isActive ? "text-indigo-700" : "text-slate-800"
                    }`}
                  >
                    {label}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {subtitle}
                  </p>
                </div>

                {isActive && (
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-indigo-600"
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* ================================================
          AI GENERATION FORM
      ================================================= */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Form Header */}

        <div className="border-b border-slate-100 bg-gradient-to-r from-indigo-50/80 via-white to-violet-50/60 px-5 py-6 sm:px-7">
          <div className="flex items-start gap-4">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <WandSparkles size={21} />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {activeFeature === "description" &&
                  "Generate a task description"}

                {activeFeature === "breakdown" &&
                  "Break down a large task"}

                {activeFeature === "suggestions" &&
                  "Get productivity suggestions"}
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                {activeFeature === "description" &&
                  "Enter a task title and get a useful description."}

                {activeFeature === "breakdown" &&
                  "Describe a large task and turn it into smaller actionable steps."}

                {activeFeature === "suggestions" &&
                  "Describe your goals and get practical productivity advice."}
              </p>
            </div>
          </div>
        </div>

        {/* Form Content */}

        <div className="p-5 sm:p-7">
          <form onSubmit={handleGenerate} className="space-y-5">
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="ai-input"
                  className="text-sm font-semibold text-slate-700"
                >
                  Your task or goal
                </label>

                <span className="text-xs text-slate-400">
                  {input.length}/
                  {activeFeature === "suggestions" ? 1000 : 200}
                </span>
              </div>

              <textarea
                id="ai-input"
                className={`${fieldClass} min-h-32 resize-y`}
                rows={4}
                maxLength={activeFeature === "suggestions" ? 1000 : 200}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={
                  activeFeature === "description"
                    ? "Example: Complete backend API development"
                    : activeFeature === "breakdown"
                      ? "Example: Build a complete e-commerce website"
                      : "Example: I want to finish my project and prepare for interviews"
                }
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex items-center gap-2 text-xs text-slate-400">
                <Sparkles size={14} className="text-indigo-500" />
                Powered by your configured AI provider
              </p>

              <button
                type="submit"
                disabled={
                  loading ||
                  input.trim().length <
                    (activeFeature === "suggestions" ? 5 : 3)
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:w-auto"
              >
                <Sparkles size={18} />
                {loading ? "Generating..." : "Generate with AI"}
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* ================================================
          AI GENERATION LOADING STATE
      ================================================= */}

      {loading && (
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-8 text-center">
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
            <Sparkles size={24} className="animate-pulse" />
          </div>

          <h3 className="text-sm font-bold text-indigo-800">
            AI is working on your request...
          </h3>

          <p className="mt-2 text-xs text-indigo-600">
            Please wait while we prepare your result.
          </p>
        </div>
      )}

      {/* ================================================
          GENERATED AI RESULTS
      ================================================= */}

      {result && !loading && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Result Header */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={21} />
              </div>

              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Generated Result
                </h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  Your AI-generated content is ready.
                </p>
              </div>
            </div>

            <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
              Provider: {provider}
            </span>
          </div>

          <div className="p-5 sm:p-7">

            {/* Description Result */}

            {activeFeature === "description" && (
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-5 sm:p-6">
                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                  {result.description}
                </p>

                <button
                  onClick={() => handleCopy(result.description)}
                  className="mt-5 inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-white px-4 py-2.5 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
                >
                  <Copy size={15} />
                  Copy description
                </button>
              </div>
            )}

            {/* Task Breakdown Result */}

            {activeFeature === "breakdown" && (
              <div className="space-y-3">
                {result.subtasks?.map((subtask, index) => (
                  <div
                    key={`${subtask.title}-${index}`}
                    className="group rounded-xl border border-slate-200 bg-white p-4 transition-all hover:border-indigo-200 hover:shadow-sm sm:p-5"
                  >
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex min-w-0 gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-bold text-indigo-600">
                          {index + 1}
                        </span>

                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-800">
                            {subtask.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {subtask.description}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleCreateSubtask(subtask)}
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2.5 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-100"
                      >
                        <Plus size={15} />
                        Add task
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Productivity Suggestions Result */}

            {activeFeature === "suggestions" && (
              <ul className="space-y-3">
                {result.suggestions?.map((suggestion, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <div className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-500">
                      <Lightbulb size={17} />
                    </div>

                    <p className="text-sm leading-6 text-slate-700">
                      {suggestion}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* ================================================
          AI GENERATION HISTORY
      ================================================= */}

      {showHistory && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* History Header */}

          <div className="flex items-center gap-3 border-b border-slate-100 px-5 py-5 sm:px-7">
            <div className="flex size-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Clock3 size={20} />
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900">
                Previous AI Requests
              </h2>

              <p className="mt-0.5 text-xs text-slate-500">
                Review your previous AI-generated requests.
              </p>
            </div>
          </div>

          {/* History Content */}

          <div className="p-5 sm:p-7">
            {history.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-10 text-center">
                <History
                  size={30}
                  className="mx-auto mb-3 text-slate-300"
                />

                <p className="text-sm font-medium text-slate-600">
                  No AI history found.
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  Your previous AI requests will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((item) => (
                  <div
                    key={item._id}
                    className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 transition-colors hover:border-indigo-100"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-indigo-600">
                        {item.feature}
                      </span>

                      <span className="text-xs text-slate-400">
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold leading-6 text-slate-800">
                      {item.input}
                    </p>

                    <div className="mt-3 flex items-center gap-2 border-t border-slate-200/70 pt-3">
                      <Sparkles size={13} className="text-indigo-500" />

                      <p className="text-xs text-slate-500">
                        Provider: {item.provider}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
