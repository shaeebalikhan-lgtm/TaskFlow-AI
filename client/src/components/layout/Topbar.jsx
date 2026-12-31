
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import {
    CalendarDays,
    Search,
    Bell,
    ChevronDown,
    UserRound,
    Settings,
    LogOut,
} from "lucide-react";

// ==============================
// Page Title Configuration
// ==============================

const pageTitles = {
    "/dashboard": {
        title: "Dashboard",
        subtitle: "Welcome back! Here's your productivity overview.",
    },
    "/tasks": {
        title: "My Tasks",
        subtitle: "Manage and organize your daily tasks.",
    },
    "/ai": {
        title: "AI Assistant",
        subtitle: "Let AI help you work smarter and faster.",
    },
    "/settings": {
        title: "Settings",
        subtitle: "Manage your account and preferences.",
    },
};

// ==============================
// Topbar Component
// ==============================

export default function Topbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const dropdownRef = useRef(null);

    // ==============================
    // Current Page Information
    // ==============================

    const currentPage = pageTitles[location.pathname] || {
        title: "TaskFlow AI",
        subtitle: "Manage your productivity in one place.",
    };

    // ==============================
    // User Information
    // ==============================

    const userName = user?.name || "User";
    const userEmail = user?.email || "";

    // ==============================
    // Current Date
    // ==============================

    const currentDate = new Date().toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
        year: "numeric",
    });

    // ==============================
    // Close Dropdown on Outside Click
    // ==============================

    useEffect(() => {
        const handleOutsideClick = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsDropdownOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);

        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    // ==============================
    // Close Dropdown on Route Change
    // ==============================

    useEffect(() => {
        setIsDropdownOpen(false);
    }, [location.pathname]);

    // ==============================
    // Logout Handler
    // ==============================

    const handleLogout = () => {
        setIsDropdownOpen(false);
        logout();
        navigate("/login", { replace: true });
    };

    // ==============================
    // Render
    // ==============================

    return (
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">

            <div className="flex min-h-[76px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">

                {/* Page Information */}

                <div className="min-w-0">
                    <h1 className="truncate text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                        {currentPage.title}
                    </h1>

                    <p className="mt-1 hidden truncate text-xs text-slate-500 sm:block">
                        {currentPage.subtitle}
                    </p>
                </div>

                {/* Right Side Actions */}

                <div className="flex shrink-0 items-center gap-2 sm:gap-4">

                    {/* Current Date */}

                    <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                        <CalendarDays
                            size={17}
                            className="text-indigo-500"
                        />

                        <span className="text-xs font-medium text-slate-600">
                            {currentDate}
                        </span>
                    </div>

                    {/* Search */}

                    <button
                        type="button"
                        aria-label="Search"
                        title="Search"
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        <Search size={20} />
                    </button>

                    {/* Notifications */}

                    <button
                        type="button"
                        aria-label="Notifications"
                        title="Notifications"
                        className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition hover:bg-indigo-50 hover:text-indigo-600"
                    >
                        <Bell size={20} />

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
                    </button>

                    {/* Divider */}

                    <div className="hidden h-9 w-px bg-slate-200 sm:block" />

                    {/* User Profile Dropdown */}

                    <div className="relative" ref={dropdownRef}>

                        <button
                            type="button"
                            onClick={() =>
                                setIsDropdownOpen((previous) => !previous)
                            }
                            aria-expanded={isDropdownOpen}
                            aria-haspopup="menu"
                            aria-label="Open user menu"
                            className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-100 sm:gap-3"
                        >
                            {/* Avatar */}

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white shadow-sm shadow-indigo-200">
                                {userName.charAt(0).toUpperCase()}
                            </div>

                            {/* User Details */}

                            <div className="hidden min-w-0 text-left sm:block">
                                <p className="max-w-32 truncate text-sm font-semibold text-slate-800">
                                    {userName}
                                </p>

                                <p className="max-w-32 truncate text-xs text-slate-500">
                                    {userEmail}
                                </p>
                            </div>

                            <ChevronDown
                                size={16}
                                className={`hidden text-slate-400 transition-transform duration-200 sm:block ${
                                    isDropdownOpen ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {/* Dropdown Menu */}

                        {isDropdownOpen && (
                            <div
                                role="menu"
                                className="absolute right-0 top-full z-50 mt-3 w-64 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
                            >

                                {/* User Information */}

                                <div className="border-b border-slate-100 bg-slate-50/70 px-4 py-4">
                                    <p className="truncate text-sm font-semibold text-slate-900">
                                        {userName}
                                    </p>

                                    <p className="mt-1 truncate text-xs text-slate-500">
                                        {userEmail}
                                    </p>
                                </div>

                                {/* Menu Options */}

                                <div className="p-2">

                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            setIsDropdownOpen(false);
                                            navigate("/settings");
                                        }}
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                                    >
                                        <UserRound size={18} />
                                        My Profile
                                    </button>

                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={() => {
                                            setIsDropdownOpen(false);
                                            navigate("/settings");
                                        }}
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-600"
                                    >
                                        <Settings size={18} />
                                        Settings
                                    </button>

                                </div>

                                {/* Logout */}

                                <div className="border-t border-slate-100 p-2">
                                    <button
                                        type="button"
                                        role="menuitem"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </button>
                                </div>

                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
