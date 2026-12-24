function MoneyHistory({ income, onDelete, error }) {
  return (
    <section className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6">
      <h2 className="text-lg font-semibold">Money history</h2>
      <p className="mt-1 text-sm text-gray-400">Money added to your wallet</p>

      {income.length === 0 ? (
        <p className="mt-5 rounded-xl border border-dashed border-gray-700 py-8 text-center text-sm text-gray-500">
          No money added yet.
        </p>
      ) : (
        <ul className="mt-5 space-y-3">
          {[...income].reverse().map((entry) => (
            <li
              key={entry.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-[#121212] p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-white">Rs. {entry.amount}</p>
                <p className="mt-1 truncate text-sm text-gray-500">
                  {entry.note || "Money added"}
                </p>
              </div>
              <button
                className="cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-red-400 transition hover:bg-red-400/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400/20 active:scale-95"
                onClick={() => {
                  if (window.confirm("Delete this money entry?")) {
                    onDelete(entry.id);
                  }
                }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}

      {error && (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default MoneyHistory;
