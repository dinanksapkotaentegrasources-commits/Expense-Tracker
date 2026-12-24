import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function SpendingChart({ expenses }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const data = [];
  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    data.push({
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      dateKey: date.toLocaleDateString("en-CA"),
      amount: 0,
    });
  }

  expenses.forEach((expense) => {
    const date = new Date(Number(expense.id));
    if (Number.isNaN(date.getTime())) return;

    const dateKey = date.toLocaleDateString("en-CA");
    const day = data.find((item) => item.dateKey === dateKey);
    const amount = Number(expense.amount);
    if (day && Number.isFinite(amount)) day.amount += amount;
  });

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (expenses.length === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center text-center text-sm text-gray-400">
        No spending data yet. Add an expense to see your week.
      </div>
    );
  }

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="spendingFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#3f3f46" strokeDasharray="4 4" vertical={false} />
          <XAxis
            dataKey="day"
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            tickFormatter={(value) => `Rs.${value}`}
          />
          <Tooltip
            cursor={{ stroke: "#5eead4", strokeDasharray: "4 4" }}
            formatter={(value) => [`Rs. ${value}`, "Spent"]}
            contentStyle={{
              background: "#121212",
              border: "1px solid #3f3f46",
              borderRadius: "12px",
              color: "#fff",
            }}
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke="#2dd4bf"
            strokeWidth={3}
            fill="url(#spendingFill)"
            isAnimationActive={!reduceMotion}
            animationDuration={400}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default SpendingChart;
