import { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import Filter from "./components/Filter";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const visible =
    filter === "All" ? expenses : expenses.filter((e) => e.category === filter);
  const total = visible.reduce((sum, e) => sum + e.amount, 0);

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-3xl font-bold text-indigo-600">Expense Tracker</h1>
      <p className="mt-2 text-xl">Total: Rs. {total}</p>

      <AddExpense onAdd={(expense) => setExpenses([...expenses, expense])} />
      <Filter selected={filter} onSelect={setFilter} />
      <ExpenseList
        expenses={visible}
        onDelete={(id) => setExpenses(expenses.filter((e) => e.id !== id))}
      />
    </div>
  );
}

export default App;