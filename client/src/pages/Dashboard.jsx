
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LogOut, CheckCircle2, Sparkles } from "lucide-react";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully.");
      navigate("/login", { replace: true });
    } catch {
      toast.error("Logout failed.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <header className="flex items-center justify-between border-b bg-white px-6 py-4">

        <div className="flex items-center gap-2">
          <CheckCircle2 className="text-indigo-600" size={27} />
          <h1 className="text-xl font-bold">TaskFlow AI</h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50"
        >
          <LogOut size={17} />
          Logout
        </button>

      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">

        <div className="rounded-2xl bg-white p-8 shadow-sm">

          <Sparkles className="mb-4 text-indigo-600" size={35} />

          <h2 className="text-3xl font-bold">
            Welcome, {user?.name}!
          </h2>

          <p className="mt-3 text-slate-500">
            Your account is authenticated successfully.
            Your productivity workspace is ready.
          </p>

          <div className="mt-6 rounded-lg bg-green-50 p-4 text-green-700">
            Authentication successful. You are logged in.
          </div>

        </div>

      </main>
    </div>
  );
};

export default Dashboard;
