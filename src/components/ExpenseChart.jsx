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
                fill="#ffffff"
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
              className="flex items-center justify-between text-sm"
            >
              <div className="flex items-center gap-2 text-gray-300">
                <span
                  aria-hidden="true"
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                {category.name}
              </div>
              <span className="font-medium text-gray-400">{percentage}%</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ExpenseChart;
