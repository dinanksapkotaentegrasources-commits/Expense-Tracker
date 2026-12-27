import { Cell, Label, Pie, PieChart, ResponsiveContainer } from "recharts";

function ExpenseChart({ expenses }) {
  const categories = [
    { name: "Food", color: "#fb923c" },
    { name: "Travel", color: "#38bdf8" },
    { name: "Bills", color: "#facc15" },
    { name: "Canteen", color: "#2dd4bf" },
  ];

  const data = categories.map((category) => ({
    ...category,
    value: expenses
      .filter((expense) => expense.category === category.name)
      .reduce((sum, expense) => {
        const amount = Number(expense.amount);
        return sum + (Number.isFinite(amount) ? amount : 0);
      }, 0),
  }));
  const total = data.reduce((sum, category) => sum + category.value, 0);
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (expenses.length === 0 || total <= 0) {
    return (
      <div className="flex h-[260px] items-center justify-center text-center text-sm text-gray-400">
        No category data yet. Your spending mix will appear here.
      </div>
    );
  }

  return (
    <div>
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={3}
              stroke="none"
              isAnimationActive={!reduceMotion}
              animationDuration={400}
            >
              {data.map((category) => (
                <Cell key={category.name} fill={category.color} />
              ))}
              <Label
                value={`Rs. ${total}`}
                position="center"
                fill="#111827"
                className="lg:fill-white"
                fontSize={16}
                fontWeight="bold"
              />
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 space-y-2">
        {data.map((category) => {
          const percentage = Math.round((category.value / total) * 100);
          return (
            <div
              key={category.name}
              className="text-sm"
            >
              <div className="flex items-center justify-between text-gray-600 lg:text-gray-300">
                <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
                </div>
                <span className="font-medium text-gray-500 lg:text-gray-400">
                  {percentage}%
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 lg:hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: category.color,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExpenseChart;
