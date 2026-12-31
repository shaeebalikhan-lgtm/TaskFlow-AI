
export default function StatCard({
    title,
    value,
    icon: Icon,
    color,
    subtitle,
}) {
    return (
        // ==============================
        // Statistic Card Container
        // ==============================
        <div className="group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40 sm:p-6">

            {/* Subtle Background Decoration */}
            <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-slate-50 transition-transform duration-300 group-hover:scale-150" />

            {/* Card Header: Title and Icon */}
            <div className="relative flex items-center justify-between gap-3">
                <p className="text-sm font-semibold tracking-wide text-slate-500">
                    {title}
                </p>

                {/* Statistic Icon */}
                <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${color}`}
                >
                    <Icon size={21} strokeWidth={2} />
                </div>
            </div>

            {/* Statistic Value */}
            <h2 className="relative mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {value}
            </h2>

            {/* Optional Subtitle */}
            {subtitle && (
                <p className="relative mt-2 text-xs font-medium leading-relaxed text-slate-500">
                    {subtitle}
                </p>
            )}

            {/* Bottom Accent */}
            <div className="absolute bottom-0 left-0 h-1 w-0 rounded-full bg-indigo-500 transition-all duration-300 group-hover:w-full" />
        </div>
    );
}

// Why create a separate component?
// Because we need several statistic cards with the same design.
// Instead of writing the same JSX repeatedly, we create one reusable component and pass different data through props.
