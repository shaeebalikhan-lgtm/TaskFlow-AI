
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

const COLORS = ["#EF4444", "#F59E0B", "#22C55E"];

export default function ProductivityChart({ priority }) {
    const data = [
        { name: "High", value: priority?.high || 0 },
        { name: "Medium", value: priority?.medium || 0 },
        { name: "Low", value: priority?.low || 0 },
    ];

    const hasTasks = data.some((item) => item.value > 0);

    return (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-semibold text-slate-900">
                Task Priority Distribution
            </h2>

            {hasTasks ? (
                <div className="mt-5 h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={data}
                                dataKey="value"
                                nameKey="name"
                                cx="50%"
                                cy="50%"
                                outerRadius={90}
                                paddingAngle={3}
                            >
                                {data.map((entry, index) => (
                                    <Cell
                                        key={entry.name}
                                        fill={COLORS[index]}
                                    />
                                ))}
                            </Pie>

                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            ) : (
                <p className="py-20 text-center text-sm text-slate-400">
                    No task data available yet.
                </p>
            )}
        </div>
    );
}
