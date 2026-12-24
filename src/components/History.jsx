import { getExpenseDate, getMonthKey, getMonthLabel } from "../utils/expenseDate";

function History({ expenses, income }) {
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const monthKeys = [
    ...new Set([
      ...expenses.map((expense) => getMonthKey(expense)),
      ...income.map((entry) => getMonthKey(entry)),
    ]),
  ]
    .filter((month) => month && month !== currentMonth)
    .sort((a, b) => b.localeCompare(a));

  if (monthKeys.length === 0) {
    return (
      <section className="animate-card-in rounded-2xl bg-[#1c1c1e] p-8 text-center shadow-xl shadow-black/20">
        <p className="text-5xl" aria-hidden="true">📚</p>
        <h1 className="mt-4 text-2xl font-bold">History</h1>
        <p className="mt-2 text-gray-400">No finished months yet.</p>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <header>
        <p className="text-sm font-medium text-teal-300">Past records</p>
        <h1 className="mt-1 text-2xl font-bold sm:text-3xl">History</h1>
      </header>

      {monthKeys.map((month) => {
        const monthIncome = income.filter(
          (entry) => getMonthKey(entry) === month,
        );
        const monthExpenses = expenses.filter(
          (expense) => getMonthKey(expense) === month,
        );
        const moneyAdded = monthIncome.reduce(
          (sum, entry) => sum + Number(entry.amount),
          0,
        );
        const cashSpent = monthExpenses
          .filter((expense) => expense.paymentType === "cash")
          .reduce((sum, expense) => sum + Number(expense.amount), 0);
        const paidShopSpent = expenses
          .filter(
            (expense) =>
              expense.paymentType === "shop" &&
              expense.paid === true &&
              expense.paidDate &&
              expense.paidDate.slice(0, 7) === month,
          )
          .reduce((sum, expense) => sum + Number(expense.amount), 0);
        const totalSpent = monthExpenses.reduce(
          (sum, expense) => sum + Number(expense.amount),
          0,
        );
        const moneyLeft = moneyAdded - cashSpent - paidShopSpent;
        const categoryTotals = ["Food", "Travel", "Bills", "Canteen"].map(
          (name) => ({
            name,
            amount: monthExpenses
              .filter((expense) => expense.category === name)
              .reduce(
                (sum, expense) => sum + Number(expense.amount),
                0,
              ),
          }),
        );

        return (
          <section
            key={month}
            className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6"
          >
            <h2 className="text-xl font-bold">{getMonthLabel(month)}</h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-[#121212] p-4">
                <p className="text-xs text-gray-500">Money added</p>
                <p className="mt-1 font-bold text-teal-300">Rs. {moneyAdded}</p>
              </div>
              <div className="rounded-xl bg-[#121212] p-4">
                <p className="text-xs text-gray-500">Total spent</p>
                <p className="mt-1 font-bold text-white">Rs. {totalSpent}</p>
              </div>
              <div className="rounded-xl bg-[#121212] p-4">
                <p className="text-xs text-gray-500">Money left</p>
                <p className={`mt-1 font-bold ${moneyLeft < 0 ? "text-red-400" : "text-teal-300"}`}>
                  Rs. {moneyLeft}
                </p>
              </div>
              <div className="rounded-xl bg-[#121212] p-4">
                <p className="text-xs text-gray-500">Categories</p>
                {categoryTotals.map((category) => (
                  <p key={category.name} className="mt-1 text-sm text-gray-300">
                    {category.name}: Rs. {category.amount}
                  </p>
                ))}
              </div>
            </div>

            {monthExpenses.length === 0 ? (
              <p className="mt-5 text-sm text-gray-500">No expense records.</p>
            ) : (
              <ul className="mt-5 space-y-2">
                {[...monthExpenses]
                  .sort((a, b) => {
                    const dateA = getExpenseDate(a);
                    const dateB = getExpenseDate(b);
                    return (dateB ? dateB.getTime() : 0) -
                      (dateA ? dateA.getTime() : 0);
                  })
                  .map((expense) => {
                    const date = getExpenseDate(expense);
                    const dateLabel = date
                      ? date.toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      : "Recent";
                    const isShop = expense.paymentType === "shop";
                    const status = isShop
                      ? expense.paid === true
                        ? "Paid"
                        : "Due"
                      : "Paid";

                    return (
                      <li
                        key={expense.id}
                        className="flex items-center justify-between gap-3 rounded-xl bg-[#121212] p-4"
                      >
                        <div>
                          <p className="font-semibold text-white">
                            {expense.title}
                          </p>
                          <p className="mt-1 text-sm text-gray-500">
                            {dateLabel} · {expense.category} ·{" "}
                            {isShop ? "Shop" : "Cash"} · {status}
                          </p>
                        </div>
                        <p className="font-bold text-white">
                          Rs. {expense.amount}
                        </p>
                      </li>
                    );
                  })}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}

export default History;
