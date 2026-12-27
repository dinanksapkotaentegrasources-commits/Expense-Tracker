function ShopSection({ expenses, balance, onPayAll }) {
  const unpaid = expenses.filter(
    (expense) =>
      expense.paymentType === "shop" && expense.paid !== true,
  );
  const totalDue = unpaid.reduce(
    (sum, expense) => sum + Number(expense.amount),
    0,
  );
  const canPay = balance >= totalDue && totalDue > 0;

  return (
    <section className="animate-card-in rounded-2xl bg-white p-5 text-gray-900 shadow-sm lg:bg-[#1c1c1e] lg:text-white lg:shadow-xl lg:shadow-black/20 sm:p-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold">Shop credit</h2>
          <p className="mt-1 text-sm text-gray-500 lg:text-gray-400">Unpaid shop expenses</p>
        </div>
        <p className="text-xl font-bold text-amber-600 lg:text-amber-300">Rs. {totalDue}</p>
      </div>

      {unpaid.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-gray-200 py-8 text-center text-sm text-gray-500 lg:border-gray-700">
          No shop credit due.
        </p>
      ) : (
        <ul className="mt-5 space-y-2">
          {unpaid.map((expense) => (
            <li
              key={expense.id}
              className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3 lg:bg-[#121212]"
            >
              <div>
                <p className="font-medium text-gray-900 lg:text-white">{expense.title}</p>
                <p className="mt-1 text-xs text-gray-500">{expense.category}</p>
              </div>
              <p className="font-semibold text-amber-600 lg:text-amber-300">
                Rs. {expense.amount}
              </p>
            </li>
          ))}
        </ul>
      )}

      <button
        className="mt-5 w-full cursor-pointer rounded-xl bg-violet-600 px-4 py-3 font-semibold text-white transition duration-150 hover:bg-violet-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 lg:bg-amber-300 lg:text-gray-950 lg:hover:bg-amber-200 lg:focus-visible:ring-amber-300/30"
        disabled={!canPay}
        onClick={() => {
          if (window.confirm("Pay all shop credit?")) {
            onPayAll();
          }
        }}
      >
        Pay all
      </button>

      {unpaid.length > 0 && !canPay && (
        <p className="mt-3 text-sm text-red-400">
          Not enough money to pay all shop credit.
        </p>
      )}
    </section>
  );
}

export default ShopSection;
