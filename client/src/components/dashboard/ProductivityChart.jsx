
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

// ==============================
// Priority Chart Configuration
// ==============================
const COLORS = ["#EF4444", "#F59E0B", "#22C55E"];

export default function ProductivityChart({ priority }) {

    // ==============================
    // Prepare Priority Distribution Data
    // ==============================
    const data = [
        { name: "High", value: priority?.high || 0 },
        { name: "Medium", value: priority?.medium || 0 },
        { name: "Low", value: priority?.low || 0 },
    ];

    // Check whether any priority contains task data
    const hasTasks = data.some((item) => item.value > 0);

    // Calculate total tasks for the chart summary
    const totalTasks = data.reduce(
        (total, item) => total + item.value,
        0
    );

    return (
        // ==============================
        // Productivity Analytics Card
        // ==============================
        <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:shadow-md sm:p-6">

            {/* Chart Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-base font-bold tracking-tight text-slate-900">
                        Task Priority Distribution
                    </h2>

                    <p className="mt-1 text-xs text-slate-500">
                        Overview of tasks by priority level
                    </p>
                </div>

                {/* Total Task Count */}
                <div className="rounded-xl bg-indigo-50 px-3 py-2">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-indigo-500">
                        Total Tasks
                    </p>
                    <p className="mt-0.5 text-xl font-bold text-indigo-700">
                        {totalTasks}
                    </p>
                </div>
            </div>

            {/* Priority Distribution Chart */}
            {hasTasks ? (
                <div className="mt-5 h-72 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius="72%"
                                innerRadius="48%"
                                paddingAngle={4}
                                cornerRadius={5}
                                stroke="none"
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            {/* Chart Tooltip */}
                            <Tooltip
                                contentStyle={{
                                    borderRadius: "12px",
                                    border: "1px solid #E2E8F0",
                                    boxShadow: "0 4px 12px rgba(15, 23, 42, 0.08)",
                                    padding: "10px 14px",
                                }}
                                itemStyle={{
                                    fontSize: "12px",
                                    fontWeight: 600,
                                }}
                                formatter={(value, name) => [
                                    `${value} tasks`,
                                    name,
                                ]}
                            />

                            {/* Chart Legend */}
                            <Legend
                                verticalAlign="bottom"
                                align="center"
                                iconType="circle"
                                iconSize={8}
                                wrapperStyle={{
                                    fontSize: "12px",
                                    color: "#64748B",
                                    paddingTop: "12px",
                                }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                // ==============================
                // Empty Chart State
                // ==============================
                <div className="flex min-h-72 flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100">
                        <PieChart size={26} className="text-slate-400" />
                    </div>

                    <p className="mt-4 text-sm font-semibold text-slate-600">
                        No task data available yet
                    </p>

                    <p className="mt-1 max-w-xs text-xs leading-relaxed text-slate-400">
                        Create some tasks to see your priority distribution here.
                    </p>
                </div>
            )}
        </div>
    );
}
