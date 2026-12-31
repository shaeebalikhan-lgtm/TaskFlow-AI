
import { Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// ==================== Pages ====================
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Tasks from "./pages/Tasks";
import AI from "./pages/AI";
import Settings from "./pages/Settings";

// ==================== Components ====================
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./components/layout/DashboardLayout";

// ==================== Context ====================
import { useAuth } from "./context/AuthContext";

// ==================== Public Route ====================
function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
          <p className="text-sm font-medium text-slate-500">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  return user ? <Navigate to="/dashboard" replace /> : children;
}

// ==================== Main App ====================
function App() {
  return (
    <>
      {/* ==================== Toast Notifications ==================== */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: "12px",
            padding: "12px 16px",
            fontSize: "14px",
          },
        }}
      />

      {/* ==================== Application Routes ==================== */}
      <Routes>

        {/* ==================== Default Route ==================== */}
        <Route
          path="/"
          element={<Navigate to="/dashboard" replace />}
        />

        {/* ==================== Public Routes ==================== */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

        {/* ==================== Protected Routes ==================== */}
        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>

            {/* Dashboard */}
            <Route
              path="/dashboard"
              element={<Dashboard />}
            />

            {/* Task Management */}
            <Route
              path="/tasks"
              element={<Tasks />}
            />

            {/* AI Assistant */}
            <Route
              path="/ai"
              element={<AI />}
            />

            {/* Settings */}
            <Route
              path="/settings"
              element={<Settings />}
            />

          </Route>
        </Route>

        {/* ==================== Not Found Route ==================== */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </>
  );
}

export default App;
