import { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import Filter from "./components/Filter";
import ExpenseList from "./components/ExpenseList";
import Sidebar from "./components/Sidebar";
import SpendingChart from "./components/SpendingChart";
import ExpenseChart from "./components/ExpenseChart";
import AddMoney from "./components/AddMoney";
import MoneyHistory from "./components/MoneyHistory";
import ShopSection from "./components/ShopSection";
import { getExpenseDate, getExpenseDateKey } from "./utils/expenseDate";

function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      const parsed = saved ? JSON.parse(saved) : [];
      const validExpense = (expense) =>
        expense &&
        typeof expense === "object" &&
        Number.isFinite(Number(expense.id)) &&
        typeof expense.title === "string" &&
        Number.isFinite(Number(expense.amount)) &&
        ["Food", "Travel", "Bills", "Canteen"].includes(expense.category);

      return Array.isArray(parsed) && parsed.every(validExpense)
        ? parsed
        : [];
    } catch {
      return [];
    }
  });
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [income, setIncome] = useState(() => {
    try {
      const saved = localStorage.getItem("income");
      const parsed = saved ? JSON.parse(saved) : [];
      const validIncome = (entry) =>
        entry &&
        typeof entry === "object" &&
        Number.isFinite(Number(entry.id)) &&
        Number.isFinite(Number(entry.amount)) &&
        Number(entry.amount) > 0 &&
        (entry.note === undefined || typeof entry.note === "string");

      return Array.isArray(parsed) && parsed.every(validIncome)
        ? parsed
        : [];
    } catch {
      return [];
    }
  });
  const [incomeError, setIncomeError] = useState("");

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("income", JSON.stringify(income));
  }, [income]);

  const visible = expenses.filter((expense) => {
    const matchesCategory =
      filter === "All" || expense.category === filter;
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const allTimeTotal = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  const totalIncome = income.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0,
  );
  const cashExpenses = expenses
    .filter((expense) => expense.paymentType === "cash")
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const paidShopExpenses = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" && expense.paid === true,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const balance = totalIncome - cashExpenses - paidShopExpenses;
  const shopDue = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" && expense.paid !== true,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const moneyLeftAfterShop = balance - shopDue;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);
  const spentToday = expenses
    .filter((expense) => getExpenseDateKey(expense) === todayKey)
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const spentLastSevenDays = expenses
    .filter((expense) => {
      const date = getExpenseDate(expense);
      return date && date >= sevenDaysAgo && date <= new Date();
    })
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const categoryTotals = ["Food", "Travel", "Bills", "Canteen"].map((name) => ({
    name,
    amount: expenses
      .filter((expense) => expense.category === name)
      .reduce((sum, expense) => sum + Number(expense.amount), 0),
  }));
  const highestCategory = categoryTotals.reduce(
    (highest, category) =>
      category.amount > highest.amount ? category : highest,
    { name: "No expenses", amount: 0 },
  );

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

          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">My money</p>
              <p className="mt-2 text-2xl font-bold text-teal-300">
                Rs. {balance}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">Shop due</p>
              <p className="mt-2 text-2xl font-bold text-amber-300">
                Rs. {shopDue}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">
                Money left after paying the shop
              </p>
              <p
                className={`mt-2 text-2xl font-bold ${moneyLeftAfterShop < 0 ? "text-red-400" : "text-teal-300"}`}
              >
                Rs. {moneyLeftAfterShop}
              </p>
            </div>
          </div>

          <div className="mb-5 grid gap-5 xl:grid-cols-3">
            <AddMoney
              onAdd={(entry) => {
                setIncome((currentIncome) => [...currentIncome, entry]);
                setIncomeError("");
              }}
            />
            <MoneyHistory
              income={income}
              error={incomeError}
              onDelete={(id) => {
                const entry = income.find((item) => item.id === id);
                if (!entry) return;

                const nextBalance = balance - Number(entry.amount);
                if (nextBalance < 0) {
                  setIncomeError(
                    "Cannot delete this money. Your balance would be negative.",
                  );
                  return;
                }

                setIncome((currentIncome) =>
                  currentIncome.filter((item) => item.id !== id),
                );
                setIncomeError("");
              }}
            />
            <ShopSection
              expenses={expenses}
              balance={balance}
              onPayAll={() => {
                const now = new Date();
                const paidDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
                setExpenses((currentExpenses) =>
                  currentExpenses.map((expense) =>
                    expense.paymentType === "shop" && expense.paid !== true
                      ? { ...expense, paid: true, paidDate }
                      : expense,
                  ),
                );
              }}
            />
          </div>

          <div className="mb-5 grid gap-4 sm:grid-cols-3">
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">Spent today</p>
              <p className="mt-2 text-2xl font-bold text-teal-300">
                Rs. {spentToday}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">Last 7 days</p>
              <p className="mt-2 text-2xl font-bold text-teal-300">
                Rs. {spentLastSevenDays}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20">
              <p className="text-sm text-gray-400">Highest category</p>
              <p className="mt-2 text-xl font-bold text-teal-300">
                {highestCategory.name}
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Rs. {highestCategory.amount}
              </p>
            </div>
          </div>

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
                    All-time total
                  </p>
                  <p className="mt-1 text-2xl font-bold text-teal-300">
                    Rs. {allTimeTotal}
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
                <input
                  className="mb-4 w-full rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
                  type="search"
                  placeholder="Search expenses..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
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
              balance={balance}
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