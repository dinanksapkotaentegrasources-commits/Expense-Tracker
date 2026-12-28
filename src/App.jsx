import { useState, useEffect, useRef } from "react";
import AddExpense from "./components/AddExpense";
import Filter from "./components/Filter";
import ExpenseList from "./components/ExpenseList";
import Sidebar from "./components/Sidebar";
import SpendingChart from "./components/SpendingChart";
import ExpenseChart from "./components/ExpenseChart";
import AddMoney from "./components/AddMoney";
import ShopSection from "./components/ShopSection";
import History from "./components/History";
import { LogOut } from "lucide-react";
import { supabase } from "./supabaseClient";
import {
  getExpenseDateKey,
  getDateString,
  getMonthKey,
  getMonthLabel,
} from "./utils/expenseDate";

// Convert Supabase column names to the field names used by the components.
function toAppExpense(row) {
  return {
    id: Number(row.id),
    title: row.title,
    amount: Number(row.amount),
    category: row.category,
    date: row.date,
    paymentType: row.payment_type,
    paid: row.paid,
    paidDate: row.paid_date,
  };
}

function toDatabaseExpense(expense) {
  return {
    id: expense.id,
    title: expense.title,
    amount: expense.amount,
    category: expense.category,
    date: expense.date,
    payment_type: expense.paymentType,
    paid: expense.paid ?? false,
    paid_date: expense.paidDate ?? null,
  };
}

function toAppIncome(row) {
  return {
    id: Number(row.id),
    amount: Number(row.amount),
    note: row.note,
    date: row.date,
  };
}

function toDatabaseIncome(entry) {
  return {
    id: entry.id,
    amount: entry.amount,
    note: entry.note ?? null,
    date: entry.date,
  };
}

function MobileLogOutButton({ onLogOut, className = "" }) {
  return (
    <button
      aria-label="Log out"
      className={`flex h-11 w-11 items-center justify-center rounded-full transition focus-visible:outline-none focus-visible:ring-4 active:scale-95 ${className}`}
      type="button"
      onClick={onLogOut}
    >
      <LogOut aria-hidden="true" className="h-5 w-5" />
    </button>
  );
}

function App({ user }) {
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("dashboard");
  const [currentDateKey, setCurrentDateKey] = useState(() =>
    getDateString(new Date()),
  );
  const [expenseDate, setExpenseDate] = useState(() =>
    getDateString(new Date()),
  );
  const currentDateRef = useRef(currentDateKey);
  const [income, setIncome] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [dataError, setDataError] = useState("");
  const [oldData, setOldData] = useState(null);
  const [isImporting, setIsImporting] = useState(false);

  useEffect(() => {
    let active = true;

    const loadData = async () => {
      const [expenseResult, incomeResult] = await Promise.all([
        supabase
          .from("expenses")
          .select("*")
          .eq("user_id", user.id)
          .order("id", { ascending: false }),
        supabase
          .from("income")
          .select("*")
          .eq("user_id", user.id)
          .order("id", { ascending: false }),
      ]);

      if (!active) return;

      if (expenseResult.error || incomeResult.error) {
        setLoadError(
          expenseResult.error?.message ||
            incomeResult.error?.message ||
            "Could not load your data.",
        );
        setIsLoading(false);
        return;
      }

      setExpenses(expenseResult.data.map(toAppExpense));
      setIncome(incomeResult.data.map(toAppIncome));

      try {
        const savedExpenses = JSON.parse(
          localStorage.getItem("expenses") || "[]",
        );
        const savedIncome = JSON.parse(
          localStorage.getItem("income") || "[]",
        );
        if (
          (Array.isArray(savedExpenses) && savedExpenses.length > 0) ||
          (Array.isArray(savedIncome) && savedIncome.length > 0)
        ) {
          setOldData({
            expenses: Array.isArray(savedExpenses) ? savedExpenses : [],
            income: Array.isArray(savedIncome) ? savedIncome : [],
          });
        }
      } catch {
        setOldData(null);
      }

      setIsLoading(false);
    };

    loadData();

    const intervalId = setInterval(() => {
      const nextDateKey = getDateString(new Date());
      if (currentDateRef.current !== nextDateKey) {
        currentDateRef.current = nextDateKey;
        setCurrentDateKey(nextDateKey);
        setExpenseDate(nextDateKey);
      }
    }, 60000);

    return () => {
      active = false;
      clearInterval(intervalId);
    };
  }, [user.id]);

  const handleAddExpense = async (expense) => {
    const { error } = await supabase
      .from("expenses")
      .insert(toDatabaseExpense(expense));

    if (error) {
      setDataError(error.message);
      return;
    }

    setExpenses((currentExpenses) => [...currentExpenses, expense]);
  };

  const handleDeleteExpense = async (id) => {
    const { error } = await supabase
      .from("expenses")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      setDataError(error.message);
      return;
    }

    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    );
  };

  const handleAddMoney = async (entry) => {
    const { error } = await supabase
      .from("income")
      .insert(toDatabaseIncome(entry));

    if (error) {
      setDataError(error.message);
      return;
    }

    setIncome((currentIncome) => [...currentIncome, entry]);
  };

  const handleUndoIncome = async (id) => {
    const { error } = await supabase
      .from("income")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

    if (error) {
      setDataError(error.message);
      return;
    }

    setIncome((currentIncome) =>
      currentIncome.filter((entry) => entry.id !== id),
    );
  };

  const handlePayAll = async () => {
    const paidDate = getDateString(new Date());
    const { error } = await supabase
      .from("expenses")
      .update({ paid: true, paid_date: paidDate })
      .eq("user_id", user.id)
      .eq("payment_type", "shop")
      .eq("paid", false);

    if (error) {
      setDataError(error.message);
      return;
    }

    setExpenses((currentExpenses) =>
      currentExpenses.map((expense) =>
        expense.paymentType === "shop" && expense.paid !== true
          ? { ...expense, paid: true, paidDate }
          : expense,
      ),
    );
  };

  const handleImport = async () => {
    if (!oldData) return;

    setIsImporting(true);
    setDataError("");

    const expenseRequest =
      oldData.expenses.length > 0
        ? supabase
            .from("expenses")
            .insert(oldData.expenses.map(toDatabaseExpense))
        : Promise.resolve({ error: null });
    const incomeRequest =
      oldData.income.length > 0
        ? supabase
            .from("income")
            .insert(oldData.income.map(toDatabaseIncome))
        : Promise.resolve({ error: null });

    const [expenseResult, incomeResult] = await Promise.all([
      expenseRequest,
      incomeRequest,
    ]);

    setIsImporting(false);

    if (expenseResult.error || incomeResult.error) {
      setDataError(
        expenseResult.error?.message ||
          incomeResult.error?.message ||
          "Could not import old data.",
      );
      return;
    }

    setExpenses(oldData.expenses);
    setIncome(oldData.income);
    localStorage.removeItem("expenses");
    localStorage.removeItem("income");
    setOldData(null);
  };

  const handleLogOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) setDataError(error.message);
  };

  const currentMonth = currentDateKey.slice(0, 7);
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
    .filter((expense) => expense.paymentType === "cash")
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const paidShopExpenses = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" && expense.paid === true,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const allTimeIncome = income.reduce(
    (sum, entry) => sum + Number(entry.amount),
    0,
  );
  const balance = allTimeIncome - cashExpenses - paidShopExpenses;
  const shopDue = expenses
    .filter(
      (expense) =>
        expense.paymentType === "shop" && expense.paid !== true,
    )
    .reduce((sum, expense) => sum + Number(expense.amount), 0);
  const spentToday = currentMonthExpenses
    .filter((expense) => getExpenseDateKey(expense) === currentDateKey)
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

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f7fb] text-gray-700">
        Loading...
      </main>
    );
  }

  if (loadError) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f7f7fb] px-4 text-center text-red-600">
        Could not load your data. {loadError}
      </main>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f7f7fb] text-gray-900 lg:bg-[#2f3035] lg:text-white">
      <div className="min-h-screen bg-[#f7f7fb] lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:bg-[#121212]">
        <Sidebar
          view={view}
          onDashboard={() => setView("dashboard")}
          onAddExpense={() => setView("add")}
          onHistory={() => setView("history")}
          onLogOut={handleLogOut}
        />

        <main className="min-w-0 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:h-screen lg:overflow-y-auto lg:p-8 lg:pb-8">
          {dataError && (
            <p className="mb-4 text-sm text-red-600" role="alert">
              {dataError}
            </p>
          )}
          {oldData && expenses.length === 0 && income.length === 0 && (
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-violet-50 px-4 py-3 text-sm text-violet-900">
              <span>Old local data found. Import it to your account?</span>
              <button
                className="rounded-lg bg-violet-600 px-3 py-2 font-medium text-white disabled:opacity-60"
                type="button"
                disabled={isImporting}
                onClick={handleImport}
              >
                {isImporting ? "Importing..." : "Import my old data"}
              </button>
            </div>
          )}
          {view === "history" ? (
            <div className="px-4 pt-[calc(1rem+env(safe-area-inset-top))] lg:px-0 lg:pt-0">
              <div className="mb-4 flex min-h-11 justify-end lg:hidden">
                <MobileLogOutButton
                  className="bg-violet-100 text-violet-700 focus-visible:ring-violet-200"
                  onLogOut={handleLogOut}
                />
              </div>
              <History expenses={expenses} income={income} />
            </div>
          ) : view === "add" ? (
            <div className="mx-auto max-w-xl px-4 pt-[calc(1rem+env(safe-area-inset-top))] lg:px-0 lg:pt-0">
              <div className="mb-4 flex min-h-11 justify-end lg:hidden">
                <MobileLogOutButton
                  className="bg-violet-100 text-violet-700 focus-visible:ring-violet-200"
                  onLogOut={handleLogOut}
                />
              </div>
              <AddExpense
                balance={balance}
                currentDate={currentDateKey}
                date={expenseDate}
                onDateChange={setExpenseDate}
                onAdd={handleAddExpense}
              />
            </div>
          ) : (
            <div id="dashboard">
          <header className="relative bg-gradient-to-br from-violet-600 to-purple-700 px-5 pb-14 pt-[calc(2rem+env(safe-area-inset-top))] text-center text-white lg:hidden">
            <MobileLogOutButton
              className="absolute right-5 top-[calc(1rem+env(safe-area-inset-top))] bg-white/15 text-white focus-visible:ring-white/40"
              onLogOut={handleLogOut}
            />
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
              onAdd={handleAddMoney}
              onUndo={handleUndoIncome}
              currentMonthIncome={currentMonthIncome}
              balance={balance}
            />
            <ShopSection
              expenses={expenses}
              balance={balance}
              onPayAll={handlePayAll}
            />
          </div>

          <div className="mb-5 grid gap-4 lg:grid-cols-2">
            <div className="animate-card-in rounded-2xl bg-white p-5 shadow-sm lg:bg-[#1c1c1e] lg:shadow-xl lg:shadow-black/20">
              <p className="text-sm text-gray-500 lg:text-gray-400">Spent today</p>
              <p className="mt-2 text-2xl font-bold text-violet-700 lg:text-teal-300">
                Rs. {spentToday}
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
            <section className="animate-card-in rounded-2xl bg-white p-3 shadow-sm sm:p-5 lg:bg-[#1c1c1e] lg:p-6 lg:shadow-xl lg:shadow-black/20">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 lg:text-white">Spending summary</h2>
                  <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
                    Daily spending for this month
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
                <SpendingChart
                  expenses={currentMonthExpenses}
                  month={currentMonth}
                />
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
                  onDelete={handleDeleteExpense}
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