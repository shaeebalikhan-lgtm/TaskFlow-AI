
import { useEffect, useState } from "react";
import {
    UserRound,
    Mail,
    ShieldCheck,
    Bell,
    Palette,
    Settings as SettingsIcon,
    CheckCircle2,
    LockKeyhole,
    Eye,
    EyeOff,
    Moon,
    Sun,
    Trash2,
    Info,
} from "lucide-react";
import { toast } from "react-hot-toast";

import { useAuth } from "../context/AuthContext";

// ==============================
// Constants
// ==============================

const NOTIFICATION_OPTIONS = [
    {
        name: "email",
        title: "Email Notifications",
        description: "Receive important updates through email.",
        icon: Mail,
    },
    {
        name: "taskUpdates",
        title: "Task Updates",
        description: "Get notified about changes to your tasks.",
        icon: SettingsIcon,
    },
    {
        name: "reminders",
        title: "Task Reminders",
        description: "Receive reminders for upcoming deadlines.",
        icon: Bell,
    },
    {
        name: "weeklyReport",
        title: "Weekly Reports",
        description: "Receive a weekly productivity summary.",
        icon: ShieldCheck,
    },
];

const PASSWORD_FIELDS = [
    {
        name: "currentPassword",
        label: "Current Password",
        autoComplete: "current-password",
    },
    {
        name: "newPassword",
        label: "New Password",
        autoComplete: "new-password",
    },
    {
        name: "confirmPassword",
        label: "Confirm New Password",
        autoComplete: "new-password",
    },
];

const INPUT_CLASS =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

// ==============================
// Reusable Section Header
// ==============================

function SectionHeader({
    icon: Icon,
    title,
    description,
    color = "indigo",
}) {
    const colors = {
        indigo: "bg-indigo-50 text-indigo-600",
        emerald: "bg-emerald-50 text-emerald-600",
        violet: "bg-violet-50 text-violet-600",
        amber: "bg-amber-50 text-amber-600",
        red: "bg-red-50 text-red-600",
    };

    return (
        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5">
            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${colors[color] || colors.indigo
                    }`}
            >
                <Icon size={21} />
            </div>

            <div>
                <h2 className="font-semibold text-slate-900">
                    {title}
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                    {description}
                </p>
            </div>
        </div>
    );
}

// ==============================
// Settings Page
// ==============================

export default function Settings() {
    const { user, changePassword } = useAuth();

    // Profile Information
    const userName = user?.name || "User";
    const userEmail = user?.email || "No email available";

    // Password State
    const [password, setPassword] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const [showPassword, setShowPassword] = useState({
        currentPassword: false,
        newPassword: false,
        confirmPassword: false,
    });

    // Password Button Validation
    const isPasswordFormValid =
        password.currentPassword.trim() !== "" &&
        password.newPassword.trim() !== "" &&
        password.confirmPassword.trim() !== "";

    // Appearance State
    const [theme, setTheme] = useState(() => {
        return localStorage.getItem("task-app-theme") || "light";
    });

    // Notification State
    const [notifications, setNotifications] = useState(() => {
        try {
            const saved = localStorage.getItem(
                "task-app-notifications"
            );

            return saved
                ? JSON.parse(saved)
                : {
                    email: true,
                    taskUpdates: true,
                    reminders: true,
                    weeklyReport: false,
                };
        } catch {
            return {
                email: true,
                taskUpdates: true,
                reminders: true,
                weeklyReport: false,
            };
        }
    });

    // ==============================
    // Persist Preferences
    // ==============================

    useEffect(() => {
        localStorage.setItem("task-app-theme", theme);

        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );
    }, [theme]);

    useEffect(() => {
        localStorage.setItem(
            "task-app-notifications",
            JSON.stringify(notifications)
        );
    }, [notifications]);

    // ==============================
    // Password Handlers
    // ==============================

    const handlePasswordChange = (event) => {
        const { name, value } = event.target;

        setPassword((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const togglePasswordVisibility = (field) => {
        setShowPassword((previous) => ({
            ...previous,
            [field]: !previous[field],
        }));
    };

    const handlePasswordSubmit = async (event) => {
        event.preventDefault();

        if (!isPasswordFormValid) {
            toast.error("Please fill in all password fields.");
            return;
        }

        if (password.newPassword.length < 8) {
            toast.error(
                "Password must contain at least 8 characters."
            );
            return;
        }

        if (
            password.newPassword !== password.confirmPassword
        ) {
            toast.error("New passwords do not match.");
            return;
        }

        setIsSubmitting(true);

        try {
            const result = await changePassword({
                currentPassword: password.currentPassword,
                newPassword: password.newPassword,
            });

            if (!result?.success) {
                toast.error(
                    "Failed to change password: " +
                    (result?.message || "Unknown error.")
                );
                return;
            }

            toast.success(
                result.message ||
                "Password changed successfully."
            );

            setPassword({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });

            setShowPassword({
                currentPassword: false,
                newPassword: false,
                confirmPassword: false,
            });
        } catch (error) {
            toast.error(
                error?.message || "Something went wrong."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    // ==============================
    // Notification Handler
    // ==============================

    const handleNotificationChange = (name) => {
        setNotifications((previous) => ({
            ...previous,
            [name]: !previous[name],
        }));

        toast.success(
            "Notification preference updated."
        );
    };

    // ==============================
    // Theme Handler
    // ==============================

    const handleThemeChange = (value) => {
        setTheme(value);

        toast.success(
            `${value === "light" ? "Light" : "Dark"} mode enabled.`
        );
    };

    // ==============================
    // Render
    // ==============================

    return (
        <div className="mx-auto max-w-5xl space-y-8">

            {/* Page Header */}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
                        <SettingsIcon size={17} />
                        Account Management
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                        Settings
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        Manage your profile, preferences and account security.
                    </p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-indigo-100 bg-indigo-50 text-indigo-600">
                    <SettingsIcon size={23} />
                </div>
            </div>

            {/* Profile Information */}

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                <SectionHeader
                    icon={UserRound}
                    title="Profile Information"
                    description="Your authenticated account information."
                />

                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-2xl font-bold text-white shadow-md shadow-indigo-200">
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="text-lg font-bold text-slate-900">
                            {userName}
                        </h3>

                        <p className="mt-1 break-all text-sm text-slate-500">
                            {userEmail}
                        </p>

                        <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <CheckCircle2 size={14} />
                            Account Active
                        </div>
                    </div>

                </div>
            </section>

            {/* Account Security */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                <SectionHeader
                    icon={ShieldCheck}
                    title="Account & Security"
                    description="Manage your account security and password."
                />

                <div className="mb-6 flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                        <Mail size={19} />
                    </div>

                    <div className="min-w-0">
                        <p className="text-xs font-medium text-slate-500">
                            Registered Email
                        </p>

                        <p className="mt-1 break-all text-sm font-semibold text-slate-800">
                            {userEmail}
                        </p>
                    </div>
                </div>

                <div className="mb-6 flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                        <ShieldCheck size={19} />
                    </div>

                    <div>
                        <p className="text-xs font-medium text-slate-500">
                            Security Status
                        </p>

                        <p className="mt-1 text-sm font-semibold text-slate-800">
                            Protected Account
                        </p>
                    </div>
                </div>

                <div className="border-t border-slate-100 pt-6">

                    <h3 className="mb-5 flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <LockKeyhole
                            size={17}
                            className="text-indigo-600"
                        />
                        Change Password
                    </h3>

                    <form
                        onSubmit={handlePasswordSubmit}
                        className="space-y-5"
                    >
                        {PASSWORD_FIELDS.map((field) => (
                            <div key={field.name}>

                                <label
                                    htmlFor={field.name}
                                    className="mb-2 block text-sm font-medium text-slate-700"
                                >
                                    {field.label}
                                </label>

                                <div className="relative">

                                    <input
                                        id={field.name}
                                        type={
                                            showPassword[field.name]
                                                ? "text"
                                                : "password"
                                        }
                                        name={field.name}
                                        value={password[field.name]}
                                        onChange={handlePasswordChange}
                                        placeholder={`Enter ${field.label.toLowerCase()}`}
                                        autoComplete={field.autoComplete}
                                        className={`${INPUT_CLASS} pr-12`}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            togglePasswordVisibility(
                                                field.name
                                            )
                                        }
                                        aria-label={
                                            showPassword[field.name]
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-indigo-600"
                                    >
                                        {showPassword[field.name] ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>

                                </div>
                            </div>
                        ))}

                        {/* Update Password Button */}

                        <div className="flex justify-end">

                            <button
                                type="submit"
                                disabled={
                                    !isPasswordFormValid ||
                                    isSubmitting
                                }
                                className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition ${!isPasswordFormValid ||
                                    isSubmitting
                                    ? "cursor-not-allowed bg-slate-300 text-slate-500"
                                    : "cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700"
                                    }`}
                            >
                                <LockKeyhole size={16} />

                                {isSubmitting
                                    ? "Updating..."
                                    : "Update Password"}
                            </button>

                        </div>
                    </form>
                </div>
            </section>

            {/* Appearance Settings */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                <SectionHeader
                    icon={Palette}
                    title="Appearance"
                    description="Choose your preferred application theme."
                    color="violet"
                />

                <div className="grid gap-4 sm:grid-cols-2">

                    <button
                        type="button"
                        onClick={() => handleThemeChange("light")}
                        aria-pressed={theme === "light"}
                        className={`rounded-2xl border p-5 text-left transition ${theme === "light"
                            ? "border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/10"
                            : "border-slate-200 hover:border-slate-300"
                            }`}
                    >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                            <Sun size={23} />
                        </div>

                        <h3 className="font-semibold text-slate-900">
                            Light Mode
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                            A clean and bright interface.
                        </p>

                        {theme === "light" && (
                            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                                <CheckCircle2 size={14} />
                                Selected
                            </span>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={() => handleThemeChange("dark")}
                        aria-pressed={theme === "dark"}
                        className={`rounded-2xl border p-5 text-left transition ${theme === "dark"
                            ? "border-indigo-500 bg-indigo-50/50 ring-2 ring-indigo-500/10"
                            : "border-slate-200 hover:border-slate-300"
                            }`}
                    >
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                            <Moon size={23} />
                        </div>

                        <h3 className="font-semibold text-slate-900">
                            Dark Mode
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                            A comfortable interface for low-light environments.
                        </p>

                        {theme === "dark" && (
                            <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600">
                                <CheckCircle2 size={14} />
                                Selected
                            </span>
                        )}
                    </button>

                </div>
            </section>

            {/* Notification Settings */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">

                <SectionHeader
                    icon={Bell}
                    title="Notifications"
                    description="Manage your notification preferences."
                    color="amber"
                />

                <div className="space-y-5">

                    {NOTIFICATION_OPTIONS.map((item) => {
                        const Icon = item.icon;
                        const enabled = notifications[item.name];

                        return (
                            <div
                                key={item.name}
                                className="flex items-center justify-between gap-4"
                            >
                                <div className="flex min-w-0 items-center gap-3">

                                    <div className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-slate-500 sm:flex">
                                        <Icon size={18} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold text-slate-800">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={enabled}
                                    aria-label={item.title}
                                    onClick={() =>
                                        handleNotificationChange(
                                            item.name
                                        )
                                    }
                                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${enabled
                                        ? "bg-indigo-600"
                                        : "bg-slate-300"
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-all ${enabled
                                            ? "left-6"
                                            : "left-1"
                                            }`}
                                    />
                                </button>
                            </div>
                        );
                    })}

                </div>
            </section>

            {/* Account Management */}

            <section className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm sm:p-7">

                <SectionHeader
                    icon={Trash2}
                    title="Account Management"
                    description="Manage sensitive account actions."
                    color="red"
                />

                <p className="text-sm leading-6 text-slate-500">
                    Account deletion and other sensitive actions require
                    secure backend integration. These actions are not
                    currently enabled.
                </p>
            </section>

            {/* Information Notice */}

            <div className="flex items-start gap-3 rounded-xl border border-indigo-100 bg-indigo-50/70 p-4">

                <Info
                    size={19}
                    className="mt-0.5 shrink-0 text-indigo-600"
                />

                <p className="text-xs leading-relaxed text-indigo-800">
                    Notification preferences and appearance are currently
                    stored locally in this browser. Password changes and
                    profile updates require backend API integration.
                </p>

            </div>

        </div>
    );
}
