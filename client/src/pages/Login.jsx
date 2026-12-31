
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  CheckCircle2,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  CircleCheck,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await login(form);

      toast.success("Welcome back!");

      navigate("/dashboard", { replace: true });
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">

      <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl shadow-slate-200/70 border border-slate-200">

        <div className="grid lg:grid-cols-2 min-h-[650px]">

          {/* Left Branding Section */}
          <div className="relative hidden lg:flex flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-12 text-white">

            {/* Background Decorations */}
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

            {/* Branding */}
            <div className="relative z-10 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur-md border border-white/20">
                <CheckCircle2 size={25} />
              </div>

              <span className="text-2xl font-bold tracking-tight">
                TaskFlow<span className="text-indigo-300"> AI</span>
              </span>
            </div>

            {/* Main Content */}
            <div className="relative z-10 max-w-md">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-indigo-100">
                <Sparkles size={16} />
                Smarter work starts here
              </div>

              <h2 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
                Organize your work.
                <br />
                <span className="text-indigo-300">
                  Achieve more.
                </span>
              </h2>

              <p className="mt-6 text-base leading-7 text-indigo-100/75">
                Bring your tasks, projects and productivity
                together in one intelligent workspace.
                Stay focused and make every day count.
              </p>

              {/* Feature Cards */}
              <div className="mt-10 space-y-4">

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-400/20 text-indigo-200">
                    <Zap size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Boost Productivity
                    </h3>
                    <p className="mt-1 text-sm text-indigo-100/65">
                      Manage your workflow efficiently.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-400/20 text-indigo-200">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold">
                      Secure Workspace
                    </h3>
                    <p className="mt-1 text-sm text-indigo-100/65">
                      Keep your account and work protected.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Footer */}
            <div className="relative z-10 flex items-center justify-between text-xs text-indigo-100/50">
              <span>© {new Date().getFullYear()} TaskFlow AI</span>
              <span>Designed for better productivity.</span>
            </div>

          </div>

          {/* Right Login Section */}
          <div className="flex flex-col justify-center px-6 py-12 sm:px-12 lg:px-14 xl:px-20">

            <div className="mx-auto w-full max-w-md">

              {/* Mobile Branding */}
              <div className="mb-10 flex items-center justify-center gap-2 lg:hidden">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <CheckCircle2 size={23} />
                </div>

                <span className="text-xl font-bold text-slate-900">
                  TaskFlow<span className="text-indigo-600"> AI</span>
                </span>
              </div>

              {/* Header */}
              <div className="mb-9">

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <LockKeyhole size={24} />
                </div>

                <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                  Welcome back
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
                  Enter your credentials to access your
                  TaskFlow AI workspace.
                </p>

              </div>

              {/* Login Form */}
              <form onSubmit={handleSubmit} className="space-y-6">

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address
                  </label>

                  <div className="group relative">

                    <Mail
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                    />

                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-12 pr-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Password
                  </label>

                  <div className="group relative">

                    <LockKeyhole
                      size={19}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-indigo-600"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      required
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      className="h-13 w-full rounded-xl border border-slate-200 bg-slate-50/50 pl-12 pr-12 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors hover:text-indigo-600"
                    >
                      {showPassword ? (
                        <EyeOff size={19} />
                      ) : (
                        <Eye size={19} />
                      )}
                    </button>

                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="group flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-600/25 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Logging in...
                    </>
                  ) : (
                    <>
                      Sign in to your account
                      <ArrowRight
                        size={18}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </>
                  )}
                </button>

              </form>

              {/* Registration */}
              <div className="mt-8 border-t border-slate-100 pt-7">

                <p className="text-center text-sm text-slate-500">
                  Don't have an account?{" "}
                  <Link
                    to="/register"
                    className="font-semibold text-indigo-600 transition-colors hover:text-indigo-800"
                  >
                    Create an account
                  </Link>
                </p>

              </div>

              {/* Security Note */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
                <CircleCheck size={15} className="text-emerald-500" />
                Secure access to your workspace
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;
