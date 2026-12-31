
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

// =====================================================
// DASHBOARD MAIN LAYOUT
// =====================================================

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#f8fafc]">

      {/* ================================================
          DESKTOP SIDEBAR
      ================================================= */}

      <aside className="hidden w-64 shrink-0 md:block">
        <Sidebar />
      </aside>

      {/* ================================================
          MAIN DASHBOARD CONTENT
      ================================================= */}

      <main className="min-w-0 flex-1">
        <Topbar/>
        <div className="mx-auto w-full max-w-[1800px] p-4 sm:p-6 lg:p-8 xl:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
