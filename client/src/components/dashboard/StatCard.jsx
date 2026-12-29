
export default function StatCard({
    title,
    value,
    icon: Icon,
    color,
    subtitle,
}) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                    {title}
                </p>

                <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={21} />
                </div>
            </div>

            <h2 className="mt-5 text-3xl font-bold text-slate-900">
                {value}
            </h2>

            {subtitle && (
                <p className="mt-2 text-xs text-slate-500">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

//Why create a separate component?
// Because we need several statistic cards with the same design. 
// Instead of writing the same JSX repeatedly, we create one reusable component and pass different data through props.