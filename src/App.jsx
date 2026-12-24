import { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import Filter from "./components/Filter";
import ExpenseList from "./components/ExpenseList";
import Sidebar from "./components/Sidebar";
import SpendingChart from "./components/SpendingChart";
import ExpenseChart from "./components/ExpenseChart";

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
    <div className="min-h-screen bg-[#2f3035] px-3 py-4 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-[#121212] lg:grid lg:grid-cols-[220px_minmax(0,1fr)]">
        <Sidebar />

        <main className="min-w-0 p-4 sm:p-6 lg:p-8" id="dashboard">
          <header className="mb-6">
            <p className="text-sm font-medium text-teal-300">Expense dashboard</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back
            </h1>
          </header>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.75fr)]">
            <section className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">Spending summary</h2>
                  <p className="mt-1 text-sm text-gray-400">
                    Daily spending for the last 7 days
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">
                    {filter === "All" ? "Total spent" : `${filter} spent`}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-teal-300">
                    Rs. {total}
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <SpendingChart expenses={expenses} />
              </div>
            </section>

            <section className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6">
              <h2 className="text-lg font-semibold">Expenditure</h2>
              <p className="mt-1 text-sm text-gray-400">
                Spending by category
              </p>
              <div className="mt-4">
                <ExpenseChart expenses={expenses} />
              </div>
            </section>
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(320px,0.6fr)]">
            <section
              className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6"
              id="transactions"
            >
              <h2 className="text-lg font-semibold">Recent expenses</h2>
              <p className="mt-1 text-sm text-gray-400">
                Your newest transactions first
              </p>
              <div className="mt-5">
                <Filter selected={filter} onSelect={setFilter} />
                <ExpenseList
                  expenses={visible}
                  onDelete={(id) =>
                    setExpenses((currentExpenses) =>
                      currentExpenses.filter((e) => e.id !== id),
                    )
                  }
                />
              </div>
            </section>

            <AddExpense
              onAdd={(expense) =>
                setExpenses((currentExpenses) => [...currentExpenses, expense])
              }
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;