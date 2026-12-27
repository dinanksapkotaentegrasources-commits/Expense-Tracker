import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getExpenseDateKey } from "../utils/expenseDate";

function SpendingChart({ expenses, month }) {
  const [year, monthNumber] = month.split("-").map(Number);
  const lastDay = new Date(year, monthNumber, 0).getDate();
  const data = [];

  for (let day = 1; day <= lastDay; day += 1) {
    data.push({
      day: String(day),
      dateKey: `${month}-${String(day).padStart(2, "0")}`,
      amount: 0,
    });
  }

  expenses.forEach((expense) => {
    const dateKey = getExpenseDateKey(expense);
    const day = data.find((item) => item.dateKey === dateKey);
    const amount = Number(expense.amount);
    if (day && Number.isFinite(amount)) day.amount += amount;
  });

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <div className="h-[260px] w-full text-gray-500 lg:text-gray-400">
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
            tick={{ fill: "currentColor", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: "currentColor", fontSize: 12 }}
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
