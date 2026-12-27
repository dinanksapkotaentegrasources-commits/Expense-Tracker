import { useState, useEffect } from "react";
import AddExpense from "./components/AddExpense";
import Filter from "./components/Filter";
import ExpenseList from "./components/ExpenseList";
import Sidebar from "./components/Sidebar";
import SpendingChart from "./components/SpendingChart";
import ExpenseChart from "./components/ExpenseChart";
import AddMoney from "./components/AddMoney";
import ShopSection from "./components/ShopSection";
import History from "./components/History";
import {
  getExpenseDate,
  getExpenseDateKey,
  getMonthKey,
  getMonthLabel,
} from "./utils/expenseDate";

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
  const [view, setView] = useState("dashboard");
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

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("income", JSON.stringify(income));
  }, [income]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const currentMonthExpenses = expenses.filter(
    (expense) => getMonthKey(expense) === currentMonth,
  );
  const currentMonthIncome = income.filter(
    (entry) => getMonthKey(entry) === currentMonth,
  );
  const visible = currentMonthExpenses.filter((expense) => {
    const matchesCategory =
      filter === "All" || expense.category === filter;
    const matchesSearch = expense.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    return matchesCategory && matchesSearch;
  });
  const allTimeTotal = currentMonthExpenses.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  const totalIncome = currentMonthIncome.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0,
  );
  const cashExpenses = expenses
    .filter(
      (expense) =>
        expense.paymentType === "cash" &&
        getMonthKey(expense) === currentMonth,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const paidShopExpenses = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" &&
        expense.paid === true &&
        expense.paidDate &&
        expense.paidDate.slice(0, 7) === currentMonth,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const balance = totalIncome - cashExpenses - paidShopExpenses;
  const shopDue = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" && expense.paid !== true,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const todayKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const sevenDaysAgo = new Date(today);
  sevenDaysAgo.setDate(today.getDate() - 6);
  const spentToday = currentMonthExpenses
    .filter((expense) => getExpenseDateKey(expense) === todayKey)
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const spentLastSevenDays = currentMonthExpenses
    .filter((expense) => {
      const date = getExpenseDate(expense);
      return date && date >= sevenDaysAgo && date <= new Date();
    })
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const categoryTotals = ["Food", "Travel", "Bills", "Canteen"].map((name) => ({
    name,
    amount: currentMonthExpenses
      .filter((expense) => expense.category === name)
      .reduce((sum, expense) => sum + Number(expense.amount), 0),
  }));
  const highestCategory = categoryTotals.reduce(
    (highest, category) =>
      category.amount > highest.amount ? category : highest,
    { name: "No expenses", amount: 0 },
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f7fb] text-gray-900 lg:bg-[#2f3035] lg:text-white">
      <div className="min-h-screen bg-[#f7f7fb] lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:bg-[#121212]">
        <Sidebar
          view={view}
          onDashboard={() => setView("dashboard")}
          onAddExpense={() => setView("add")}
          onHistory={() => setView("history")}
        />

        <main className="min-w-0 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:h-screen lg:overflow-y-auto lg:p-8 lg:pb-8">
          {view === "history" ? (
            <div className="px-4 pt-4 lg:px-0 lg:pt-0">
              <History expenses={expenses} income={income} />
            </div>
          ) : view === "add" ? (
            <div className="mx-auto max-w-xl px-4 pt-4 lg:px-0 lg:pt-0">
              <AddExpense
                balance={balance}
                onAdd={(expense) =>
                  setExpenses((currentExpenses) => [
                    ...currentExpenses,
                    expense,
                  ])
                }
              />
            </div>
          ) : (
            <div id="dashboard">
          <header className="bg-gradient-to-br from-violet-600 to-purple-700 px-5 pb-14 pt-8 text-center text-white lg:hidden">
            <p className="text-sm font-medium text-violet-100">
              {getMonthLabel(currentMonth)}
            </p>
            <p className="mt-5 text-sm text-violet-100">My money</p>
            <p className="mt-1 text-4xl font-bold">Rs. {balance}</p>
          </header>

          <div className="-mt-7 rounded-t-[28px] bg-[#f7f7fb] px-4 pt-5 pb-0 lg:mt-0 lg:rounded-none lg:bg-transparent lg:p-0">
          <header className="mb-6 hidden lg:block">
            <p className="text-sm font-medium text-teal-300">
              {getMonthLabel(currentMonth)}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              Welcome back
            </h1>
          </header>

          <div className="mb-5 grid grid-cols-2 gap-3 lg:hidden">
            <div className="animate-card-in rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Money added</p>
              <p className="mt-2 text-lg font-bold text-violet-700">
                Rs. {totalIncome}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-xs text-gray-500">Spent this month</p>
              <p className="mt-2 text-lg font-bold text-violet-700">
                Rs. {allTimeTotal}
              </p>
            </div>
          </div>

          <div className="mb-5 grid gap-4 lg:grid-cols-2">
            <div className="hidden animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:block lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-400">My money</p>
              <p className="mt-2 text-2xl font-bold text-violet-700 lg:text-teal-300">
                Rs. {balance}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-500 lg:text-gray-400">Shop due</p>
              <p className="mt-2 text-2xl font-bold text-amber-600 lg:text-amber-300">
                Rs. {shopDue}
              </p>
            </div>
          </div>

          <div className="mb-5 grid gap-5 xl:grid-cols-2">
            <AddMoney
              onAdd={(entry) => {
                setIncome((currentIncome) => [...currentIncome, entry]);
              }}
              onUndo={(id) =>
                setIncome((currentIncome) =>
                  currentIncome.filter((entry) => entry.id !== id),
                )
              }
              currentMonthIncome={currentMonthIncome}
              balance={balance}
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

          <div className="mb-5 grid gap-4 lg:grid-cols-3">
            <div className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-500 lg:text-gray-400">Spent today</p>
              <p className="mt-2 text-2xl font-bold text-violet-700 lg:text-teal-300">
                Rs. {spentToday}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-500 lg:text-gray-400">Last 7 days</p>
              <p className="mt-2 text-2xl font-bold text-violet-700 lg:text-teal-300">
                Rs. {spentLastSevenDays}
              </p>
            </div>
            <div className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-500 lg:text-gray-400">Highest category</p>
              <p className="mt-2 text-xl font-bold text-violet-700 lg:text-teal-300">
                {highestCategory.name}
              </p>
              <p className="mt-1 text-sm text-gray-500 lg:text-gray-500">
                Rs. {highestCategory.amount}
              </p>
            </div>
          </div>

          <div className="grid gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(280px,0.75fr)]">
            <section className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20 sm:p-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 lg:text-white">Spending summary</h2>
                  <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
                    Daily spending for the last 7 days
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500 lg:text-gray-400">
                    This month total
                  </p>
                  <p className="mt-1 text-2xl font-bold text-violet-700 lg:text-teal-300">
                    Rs. {allTimeTotal}
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <SpendingChart expenses={currentMonthExpenses} />
              </div>
            </section>

            <section className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20 sm:p-6">
              <h2 className="text-lg font-semibold text-gray-900 lg:text-white">Expenditure</h2>
              <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
                Spending by category
              </p>
              <div className="mt-4">
                <ExpenseChart expenses={currentMonthExpenses} />
              </div>
            </section>
          </div>

          <div className="mt-5">
            <section
              className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20 sm:p-6"
              id="transactions"
            >
              <h2 className="text-lg font-semibold text-gray-900 lg:text-white">Recent expenses</h2>
              <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
                Your newest transactions first
              </p>
              <div className="mt-5">
                <input
                  className="mb-4 w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 lg:border-gray-700 lg:bg-[#121212] lg:text-white lg:placeholder:text-gray-600 lg:focus:border-teal-400 lg:focus:ring-teal-400/10"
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

          </div>
          </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;