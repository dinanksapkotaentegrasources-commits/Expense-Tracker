import { useState } from "react";
import ExpenseChart from "./ExpenseChart";
import SpendingChart from "./SpendingChart";
import {
  getExpenseDate,
  getExpenseDateKey,
} from "../utils/expenseDate";
import { ArrowLeft } from "lucide-react";

function History({ expenses }) {
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const currentYear = new Date().getFullYear();
  const years = [
    ...new Set([
      currentYear,
      ...expenses.map((expense) => {
        const date = getExpenseDate(expense);
        return date ? date.getFullYear() : null;
      }),
    ]),
  ]
    .filter((year) => year !== null)
    .sort((a, b) => b - a);

  const selectedExpenses = selectedYear
    ? expenses.filter((expense) => {
        const date = getExpenseDate(expense);
        return date && date.getFullYear() === selectedYear;
      })
    : [];

  const monthExpenses = selectedMonth !== null
    ? selectedExpenses.filter((expense) => {
        const date = getExpenseDate(expense);
        return date && date.getMonth() === selectedMonth;
      })
    : [];

  if (selectedMonth !== null && selectedYear) {
    const monthKey = `${selectedYear}-${String(selectedMonth + 1).padStart(2, "0")}`;
    const dayGroups = [...monthExpenses]
      .sort((a, b) => {
        const dateA = getExpenseDate(a);
        const dateB = getExpenseDate(b);
        return (dateB ? dateB.getTime() : 0) -
          (dateA ? dateA.getTime() : 0);
      })
      .reduce((groups, expense) => {
        const dateKey = getExpenseDateKey(expense);
        const existingGroup = groups.find((group) => group.dateKey === dateKey);
        const amount = Number(expense.amount);

        if (existingGroup) {
          existingGroup.expenses.push(expense);
          existingGroup.total += amount;
        } else {
          groups.push({
            dateKey,
            date: getExpenseDate(expense),
            expenses: [expense],
            total: amount,
          });
        }

        return groups;
      }, [])
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey));
    const monthName = new Date(
      selectedYear,
      selectedMonth,
      1,
    ).toLocaleDateString("en-US", { month: "long" });

    return (
      <div className="space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-violet-700 lg:text-teal-300">
              {selectedYear} · {monthName}
            </p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              Month details
            </h1>
          </div>
          <button
            className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 lg:border-gray-700 lg:text-gray-300 lg:hover:bg-gray-800 lg:hover:text-white lg:focus-visible:ring-teal-400/20"
            onClick={() => setSelectedMonth(null)}
          >
            <ArrowLeft aria-hidden="true" className="mr-1 inline h-4 w-4" />
            Back
          </button>
        </header>

        <section className="animate-card-in rounded-2xl bg-white p-3 text-gray-900 shadow-sm sm:p-5 lg:bg-[#1c1c1e] lg:p-6 lg:text-white lg:shadow-xl lg:shadow-black/20">
          <h2 className="text-lg font-semibold">Spending summary</h2>
          <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
            Daily spending for this month
          </p>
          <div className="mt-4">
            <SpendingChart expenses={monthExpenses} month={monthKey} />
          </div>
        </section>

        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.6fr)]">
          <section className="animate-card-in overflow-hidden rounded-2xl bg-white p-5 text-gray-900 shadow-sm lg:bg-[#1c1c1e] lg:text-white lg:shadow-xl lg:shadow-black/20 sm:p-6">
            <h2 className="text-lg font-semibold">Expenses</h2>
            {monthExpenses.length === 0 ? (
              <p className="mt-5 rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-500 lg:border-gray-700">
                No expenses in this month.
              </p>
            ) : (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full table-fixed text-left text-sm">
                  <thead className="text-gray-500">
                    <tr>
                      <th className="pb-3 pr-4 font-medium">Date</th>
                      <th className="pb-3 pr-4 font-medium">Title</th>
                      <th className="pb-3 pr-4 font-medium">Category</th>
                      <th className="pb-3 text-right font-medium">Amount</th>
                    </tr>
                  </thead>
                  {dayGroups.map((group) => (
                    <tbody key={group.dateKey}>
                      <tr className="border-t border-gray-200 lg:border-gray-800">
                        <td
                          colSpan="3"
                          className="py-3 pr-4 font-medium text-gray-900 lg:text-white"
                        >
                          {group.date
                            ? group.date.toLocaleDateString("en-US", {
                                month: "short",
                                day: "numeric",
                              })
                            : "Recent"}
                        </td>
                        <td className="py-3 text-right font-bold text-gray-900 lg:text-white">
                          Rs. {group.total}
                        </td>
                      </tr>
                      {group.expenses.map((expense) => {
                        const date = getExpenseDate(expense);
                        const dateLabel = date
                          ? date.toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                            })
                          : "Recent";

                        return (
                          <tr
                            key={expense.id}
                            className="border-t border-gray-200 lg:border-gray-800"
                          >
                            <td className="break-words py-3 pr-2 text-gray-500 lg:pr-4 lg:text-gray-400">
                              {dateLabel}
                            </td>
                            <td className="break-words py-3 pr-2 font-medium text-gray-900 lg:pr-4 lg:text-white">
                              {expense.title}
                            </td>
                            <td className="break-words py-3 pr-2 text-gray-500 lg:pr-4 lg:text-gray-400">
                              {expense.category}
                            </td>
                            <td className="break-words py-3 text-right font-bold text-gray-900 lg:text-white">
                              Rs. {expense.amount}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  ))}
                </table>
              </div>
            )}
          </section>

          <section className="animate-card-in rounded-2xl bg-white p-5 text-gray-900 shadow-sm lg:bg-[#1c1c1e] lg:text-white lg:shadow-xl lg:shadow-black/20 sm:p-6">
            <h2 className="text-lg font-semibold">Category chart</h2>
            <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">
              Where this month&apos;s money went
            </p>
            <div className="mt-4">
              <ExpenseChart expenses={monthExpenses} />
            </div>
          </section>
        </div>
      </div>
    );
  }

  if (selectedYear) {
    return (
      <div className="space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-violet-700 lg:text-teal-300">Year overview</p>
            <h1 className="mt-1 text-2xl font-bold sm:text-3xl">
              {selectedYear}
            </h1>
          </div>
          <button
            className="cursor-pointer rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-violet-50 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 lg:border-gray-700 lg:text-gray-300 lg:hover:bg-gray-800 lg:hover:text-white lg:focus-visible:ring-teal-400/20"
            onClick={() => setSelectedYear(null)}
          >
            <ArrowLeft aria-hidden="true" className="mr-1 inline h-4 w-4" />
            Back
          </button>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 12 }, (_, month) => {
            const monthExpenses = selectedExpenses.filter((expense) => {
              const date = getExpenseDate(expense);
              return date && date.getMonth() === month;
            });
            const total = monthExpenses.reduce(
              (sum, expense) => sum + Number(expense.amount),
              0,
            );
            const monthName = new Date(
              selectedYear,
              month,
              1,
            ).toLocaleDateString("en-US", { month: "long" });

            return (
              <button
                key={month}
                className="animate-card-in cursor-pointer rounded-2xl bg-white p-5 text-left text-gray-900 shadow-sm transition hover:-translate-y-1 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 lg:bg-[#1c1c1e] lg:text-white lg:shadow-xl lg:shadow-black/20 lg:hover:bg-[#242424] lg:focus-visible:ring-teal-400/20"
                onClick={() => setSelectedMonth(month)}
              >
                <p className="text-sm text-gray-500 lg:text-gray-400">{monthName}</p>
                <p className="mt-2 text-xl font-bold text-violet-700 lg:text-teal-300">
                  Rs. {total}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-medium text-violet-700 lg:text-teal-300">Expense history</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">History</h1>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {years.map((year) => {
          const yearExpenses = expenses.filter((expense) => {
            const date = getExpenseDate(expense);
            return date && date.getFullYear() === year;
          });
          const total = yearExpenses.reduce(
            (sum, expense) => sum + Number(expense.amount),
            0,
          );

          return (
            <button
              key={year}
              className="animate-card-in cursor-pointer rounded-2xl bg-white p-5 text-left text-gray-900 shadow-sm transition hover:-translate-y-1 hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 lg:bg-[#1c1c1e] lg:text-white lg:shadow-xl lg:shadow-black/20 lg:hover:bg-[#242424] lg:focus-visible:ring-teal-400/20"
              onClick={() => setSelectedYear(year)}
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-lg font-bold">{year}</p>
                {year === currentYear && (
                  <span className="rounded-full bg-teal-400/15 px-2 py-1 text-xs font-semibold text-teal-300">
                    running
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-gray-500 lg:text-gray-400">Total spent</p>
              <p className="mt-1 text-2xl font-bold text-violet-700 lg:text-teal-300">
                Rs. {total}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default History;
