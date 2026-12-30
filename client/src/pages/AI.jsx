
import { useState } from "react";
import toast from "react-hot-toast";
import {
  Sparkles,
  ListTree,
  Lightbulb,
  History,
  Plus,
  Copy,
} from "lucide-react";

import aiService from "../services/aiService";
import taskService from "../services/taskService";

const features = [
  { id: "description", label: "Description", icon: Sparkles },
  { id: "breakdown", label: "Task Breakdown", icon: ListTree },
  { id: "suggestions", label: "Suggestions", icon: Lightbulb },
];

export default function AI() {
  const [activeFeature, setActiveFeature] = useState("description");
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [provider, setProvider] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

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
        error.response?.data?.message || "AI generation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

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

  const handleHistory = async () => {
    try {
      const response = await aiService.getHistory();
      setHistory(response.history);
      setShowHistory(true);
    } catch (error) {
      toast.error("Unable to load AI history");
    }
  };

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success("Copied to clipboard");
    } catch {
      toast.error("Could not copy text");
    }
  };

  const resetFeature = (feature) => {
    setActiveFeature(feature);
    setInput("");
    setResult(null);
    setProvider("");
    setShowHistory(false);
  };

  const fieldClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-indigo-600">
            <Sparkles size={21} />
            <span className="text-sm font-semibold">TaskFlow AI</span>
          </div>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            AI Assistant
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Plan, organize and improve your productivity with AI.
          </p>
        </div>

        <button
          onClick={handleHistory}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium hover:bg-slate-50"
        >
          <History size={17} />
          AI History
        </button>
      </header>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {features.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => resetFeature(id)}
            className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
              activeFeature === id
                ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
            }`}
          >
            <Icon size={21} />
            <span className="text-sm font-semibold">{label}</span>
          </button>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          {activeFeature === "description" && "Generate a task description"}
          {activeFeature === "breakdown" && "Break down a large task"}
          {activeFeature === "suggestions" && "Get productivity suggestions"}
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          {activeFeature === "description" &&
            "Enter a task title and get a useful description."}
          {activeFeature === "breakdown" &&
            "Describe a large task and turn it into smaller actionable steps."}
          {activeFeature === "suggestions" &&
            "Describe your goals and get practical productivity advice."}
        </p>

        <form onSubmit={handleGenerate} className="mt-6 space-y-4">
          <textarea
            className={fieldClass}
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

          <button
            type="submit"
            disabled={loading || input.trim().length < (activeFeature === "suggestions" ? 5 : 3)}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            <Sparkles size={18} />
            {loading ? "Generating..." : "Generate with AI"}
          </button>
        </form>
      </section>

      {loading && (
        <div className="rounded-2xl border border-indigo-100 bg-indigo-50 p-6 text-center text-sm text-indigo-700">
          <Sparkles className="mx-auto mb-2" size={24} />
          AI is working on your request...
        </div>
      )}

      {result && !loading && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-semibold">Generated Result</h2>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
              Provider: {provider}
            </span>
          </div>

          {activeFeature === "description" && (
            <div className="mt-5 rounded-xl bg-slate-50 p-5">
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {result.description}
              </p>

              <button
                onClick={() => handleCopy(result.description)}
                className="mt-4 flex items-center gap-2 text-sm font-medium text-indigo-600"
              >
                <Copy size={16} />
                Copy description
              </button>
            </div>
          )}

          {activeFeature === "breakdown" && (
            <div className="mt-5 space-y-3">
              {result.subtasks?.map((subtask, index) => (
                <div
                  key={`${subtask.title}-${index}`}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 gap-3">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-sm font-semibold text-indigo-600">
                        {index + 1}
                      </span>

                      <div>
                        <h3 className="font-semibold text-slate-800">
                          {subtask.title}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          {subtask.description}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => handleCreateSubtask(subtask)}
                      className="flex shrink-0 items-center gap-1 rounded-lg bg-indigo-50 px-3 py-2 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                    >
                      <Plus size={15} />
                      Add task
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeFeature === "suggestions" && (
            <ul className="mt-5 space-y-3">
              {result.suggestions?.map((suggestion, index) => (
                <li
                  key={index}
                  className="flex gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-700"
                >
                  <Lightbulb
                    size={18}
                    className="shrink-0 text-amber-500"
                  />
                  {suggestion}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {showHistory && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Previous AI Requests</h2>

          {history.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No AI history found.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {history.map((item) => (
                <div
                  key={item._id}
                  className="rounded-xl bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <span className="text-xs font-semibold uppercase text-indigo-600">
                      {item.feature}
                    </span>
                    <span className="text-xs text-slate-400">
                      {new Date(item.createdAt).toLocaleString()}
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-medium text-slate-800">
                    {item.input}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    Provider: {item.provider}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
