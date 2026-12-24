function Sidebar({ view, onDashboard, onAddExpense, onHistory }) {
  const itemClass = (active) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 ${active
      ? "bg-teal-400/15 text-teal-300"
      : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <aside className="border-b border-gray-800 bg-[#121212] p-4 lg:min-h-full lg:border-b-0 lg:border-r lg:p-6">
      <div className="lg:sticky lg:top-8">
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

        <nav className="mt-4 flex gap-2 overflow-x-auto lg:mt-10 lg:flex-col" aria-label="Main navigation">
          <button
            className={itemClass(view === "dashboard")}
            onClick={() => onDashboard()}
          >
            <span aria-hidden="true">▦</span>
            Dashboard
          </button>
          <button
            className={itemClass(view === "add")}
            onClick={() => onAddExpense()}
          >
            <span aria-hidden="true">＋</span>
            Add Expense
          </button>
          <button
            className={itemClass(view === "history")}
            onClick={() => onHistory()}
          >
            <span aria-hidden="true">◷</span>
            History
          </button>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
