function Sidebar() {
  return (
    <aside className="hidden border-r border-gray-800 bg-[#121212] p-6 lg:block">
      <div className="sticky top-8">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/15 text-xl"
          >
            💸
          </span>
          <div>
            <p className="font-bold">Expense Tracker</p>
            <p className="text-xs text-gray-500">Money dashboard</p>
          </div>
        </div>

        <nav className="mt-10 flex flex-col gap-2" aria-label="Main navigation">
          <a
            href="#dashboard"
            className="rounded-xl bg-teal-400/15 px-4 py-3 text-sm font-medium text-teal-300 transition hover:bg-teal-400/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            Dashboard
          </a>
          <a
            href="#add-expense"
            className="rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            Add Expense
          </a>
          <a
            href="#transactions"
            className="rounded-xl px-4 py-3 text-sm font-medium text-gray-400 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300"
          >
            Transactions
          </a>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
