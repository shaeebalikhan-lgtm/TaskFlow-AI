
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  BrainCircuit,
  Settings,
  LogOut,
  Zap,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

// =====================================================
// SIDEBAR NAVIGATION CONFIGURATION
// =====================================================

const links = [
  {
    to: "/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    to: "/tasks",
    label: "My Tasks",
    icon: CheckSquare,
  },
  {
    to: "/ai",
    label: "AI Assistant",
    icon: BrainCircuit,
  },
  {
    to: "/settings",
    label: "Settings",
    icon: Settings,
  },
];

// =====================================================
// SIDEBAR COMPONENT
// =====================================================

export default function Sidebar() {
  const { logout } = useAuth();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200/80 bg-white">

      {/* ================================================
          BRAND LOGO AND APPLICATION NAME
      ================================================= */}

      <div className="border-b border-slate-100 px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200">
            <Zap size={23} fill="currentColor" />
          </div>

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
              TaskFlow <span className="text-indigo-600">AI</span>
            </h1>

            <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
              Productivity workspace
            </p>
          </div>
        </div>
      </div>

      {/* ================================================
          NAVIGATION LINKS
      ================================================= */}

      <div className="flex-1 overflow-y-auto px-4 py-7">
        <div className="mb-4 flex items-center justify-between px-3">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Workspace
          </p>

          <Sparkles size={14} className="text-indigo-400" />
        </div>

        <nav className="space-y-1.5">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/dashboard"}
              className={({ isActive }) =>
                `group relative flex items-center gap-3 overflow-hidden rounded-xl px-3.5 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {/* Active Navigation Indicator */}

                  {isActive && (
                    <span className="absolute inset-y-2 left-0 w-1 rounded-r-full bg-indigo-600" />
                  )}

                  {/* Navigation Icon */}

                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-colors ${
                      isActive
                        ? "bg-indigo-100 text-indigo-600"
                        : "bg-transparent text-slate-400 group-hover:bg-white group-hover:text-indigo-600"
                    }`}
                  >
                    <Icon size={19} strokeWidth={isActive ? 2.4 : 2} />
                  </span>

                  {/* Navigation Label */}

                  <span className="flex-1">{label}</span>

                  {isActive && (
                    <ChevronRight
                      size={16}
                      className="text-indigo-500"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* ================================================
            AI WORKSPACE PROMOTION
        ================================================= */}

        <div className="mt-10 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-4">
          <div className="mb-3 flex size-9 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
            <Sparkles size={18} />
          </div>

          <h3 className="text-sm font-bold text-slate-800">
            Work smarter with AI
          </h3>

          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Turn your ideas into actionable tasks with your AI assistant.
          </p>

          <NavLink
            to="/ai"
            className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-indigo-600 transition-colors hover:text-indigo-800"
          >
            Explore AI
            <ChevronRight size={14} />
          </NavLink>
        </div>
      </div>

      {/* ================================================
          SIDEBAR FOOTER AND SIGN OUT
      ================================================= */}

      <div className="border-t border-slate-100 p-4">
        <button
          onClick={logout}
          className="group flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold text-slate-500 transition-all duration-200 hover:bg-rose-50 hover:text-rose-600"
        >
          <span className="flex size-9 items-center justify-center rounded-lg bg-slate-50 text-slate-400 transition-colors group-hover:bg-rose-100 group-hover:text-rose-600">
            <LogOut size={18} />
          </span>

          <span className="flex-1 text-left">Sign out</span>

          <ChevronRight
            size={15}
            className="opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
          />
        </button>

        <p className="mt-3 text-center text-[10px] font-medium text-slate-400">
          TaskFlow AI · Your productivity partner
        </p>
      </div>
    </aside>
  );
}
