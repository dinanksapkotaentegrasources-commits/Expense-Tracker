import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useEffect, useState } from "react";
import { getExpenseDateKey } from "../utils/expenseDate";

function SpendingChart({ expenses, month }) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1023px)").matches
      : false,
  );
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

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 1023px)");
    const handleChange = () => setIsMobile(mediaQuery.matches);

    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const total = data.reduce((sum, day) => sum + day.amount, 0);
  const highestDay = data.reduce(
    (highest, day) => (day.amount > highest.amount ? day : highest),
    { day: "1", amount: 0 },
  );
  const mobileTicks = [
    1,
    5,
    10,
    15,
    20,
    ...(lastDay >= 30 ? [25] : []),
    lastDay,
  ]
    .filter((day, index, ticks) => ticks.indexOf(day) === index)
    .map(String);
  const monthLabel = new Date(year, monthNumber - 1, 1).toLocaleDateString(
    "en-US",
    { month: "short" },
  );
  const highestDayLabel = `${monthLabel} ${highestDay.day}`;
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const formatYAxisValue = (value) => {
    if (value < 1000) return `Rs.${value}`;

    const thousands = Number((value / 1000).toFixed(1));
    return `Rs.${thousands}k`;
  };

  if (total === 0) {
    return (
      <div className="flex h-[260px] items-center justify-center text-center text-sm text-gray-400">
        No spending in this month.
      </div>
    );
  }

  return (
    <div className="w-full text-gray-500 lg:text-gray-400">
      <div className="mb-4 grid grid-cols-2 gap-2 lg:hidden">
        <div className="rounded-xl bg-violet-50 px-3 py-2 text-gray-700">
          <p className="text-xs text-gray-500">Total</p>
          <p className="mt-1 text-sm font-bold text-violet-700">
            Rs. {total}
          </p>
        </div>
        <div className="rounded-xl bg-violet-50 px-3 py-2 text-gray-700">
          <p className="text-xs text-gray-500">Highest day</p>
          <p className="mt-1 text-sm font-bold text-violet-700">
            {highestDayLabel} · Rs. {highestDay.amount}
          </p>
        </div>
      </div>
      <div className="h-[260px] w-full">
        <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={
            isMobile
              ? { top: 10, right: 10, left: 0, bottom: 0 }
              : { top: 10, right: 10, left: -20, bottom: 0 }
          }
        >
          <defs>
            <linearGradient
              id={isMobile ? "mobileSpendingFill" : "spendingFill"}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor={isMobile ? "#8b5cf6" : "#2dd4bf"}
                stopOpacity={isMobile ? 0.35 : 0.45}
              />
              <stop
                offset="100%"
                stopColor={isMobile ? "#8b5cf6" : "#2dd4bf"}
                stopOpacity={0}
              />
            </linearGradient>
          </defs>
          <CartesianGrid
            stroke={isMobile ? "#d1d5db" : "#3f3f46"}
            strokeDasharray="4 4"
            vertical={false}
          />
          <XAxis
            dataKey="day"
            ticks={isMobile ? mobileTicks : undefined}
            interval={isMobile ? 0 : undefined}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "currentColor", fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            width={isMobile ? 48 : undefined}
            tick={{ fill: "currentColor", fontSize: 12 }}
            tickFormatter={
              isMobile ? formatYAxisValue : (value) => `Rs.${value}`
            }
          />
          <Tooltip
            trigger="axis"
            cursor={{
              stroke: isMobile ? "#8b5cf6" : "#5eead4",
              strokeDasharray: "4 4",
            }}
            formatter={(value) => [`Rs. ${value}`, "Spent"]}
            labelFormatter={
              isMobile
                ? (day) =>
                    new Date(
                      year,
                      monthNumber - 1,
                      Number(day),
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })
                : undefined
            }
            contentStyle={{
              background: "#121212",
              border: `1px solid ${isMobile ? "#8b5cf6" : "#3f3f46"}`,
              borderRadius: "12px",
              color: "#fff",
              fontSize: isMobile ? "12px" : undefined,
            }}
            labelStyle={
              isMobile ? { color: "#fff", fontWeight: 600 } : undefined
            }
            itemStyle={isMobile ? { color: "#c4b5fd" } : undefined}
          />
          <Area
            type="monotone"
            dataKey="amount"
            stroke={isMobile ? "#8b5cf6" : "#2dd4bf"}
            strokeWidth={3}
            fill={
              isMobile
                ? "url(#mobileSpendingFill)"
                : "url(#spendingFill)"
            }
            isAnimationActive={!reduceMotion}
            animationDuration={400}
          />
        </AreaChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}

export default SpendingChart;
