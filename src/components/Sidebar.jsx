import {
  History as HistoryIcon,
  LayoutDashboard,
  LogOut,
  Plus,
  Wallet,
} from "lucide-react";

function Sidebar({
  view,
  onDashboard,
  onAddExpense,
  onHistory,
  onLogOut,
}) {
  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 border-t border-gray-200 bg-white px-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] lg:sticky lg:top-0 lg:h-screen lg:border-t-0 lg:border-r lg:border-gray-800 lg:bg-[#121212] lg:px-6 lg:pb-6 lg:pt-6 lg:shadow-none">
      <div className="lg:sticky lg:top-8">
        <div className="hidden items-center gap-3 lg:flex">
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/15 text-xl"
          >
            <Wallet aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <p className="font-bold">Expense Tracker</p>
            <p className="text-xs text-gray-500">Money dashboard</p>
          </div>
        </div>

        <nav className="flex items-end justify-around gap-2 lg:mt-10 lg:flex-col lg:items-stretch lg:justify-start" aria-label="Main navigation">
          <button
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:flex-none lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-sm lg:focus-visible:ring-teal-300 ${view === "dashboard"
              ? "text-violet-700 lg:bg-teal-400/15 lg:text-teal-300"
              : "text-gray-500 hover:text-violet-700 lg:text-gray-400 lg:hover:bg-gray-800 lg:hover:text-white"
            }`}
            onClick={() => onDashboard()}
          >
            <LayoutDashboard
              aria-hidden="true"
              className="h-5 w-5 lg:h-4 lg:w-4"
            />
            Dashboard
          </button>
          <button
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 text-xs font-medium text-gray-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:flex-none lg:flex-row lg:gap-3 lg:rounded-xl lg:px-4 lg:py-3 lg:text-sm lg:focus-visible:ring-teal-300 ${view === "add"
              ? "lg:bg-teal-400/15 lg:text-teal-300"
              : "lg:text-gray-400 lg:hover:bg-gray-800 lg:hover:text-white"
            }`}
            onClick={() => onAddExpense()}
          >
            <span
              aria-hidden="true"
              className={`flex h-14 w-14 -translate-y-5 items-center justify-center rounded-full text-3xl shadow-lg transition active:scale-95 lg:h-auto lg:w-auto lg:translate-y-0 lg:rounded-none lg:bg-transparent lg:text-base lg:shadow-none ${view === "add"
                ? "bg-violet-700 text-white lg:bg-transparent lg:text-teal-300"
                : "bg-violet-600 text-white lg:bg-transparent lg:text-gray-400"
              }`}
            >
              <Plus
                aria-hidden="true"
                className="h-8 w-8 lg:h-4 lg:w-4"
              />
            </span>
            <span className="-mt-5 lg:mt-0">Add</span>
          </button>
          <button
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:flex-none lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-sm lg:focus-visible:ring-teal-300 ${view === "history"
              ? "text-violet-700 lg:bg-teal-400/15 lg:text-teal-300"
              : "text-gray-500 hover:text-violet-700 lg:text-gray-400 lg:hover:bg-gray-800 lg:hover:text-white"
            }`}
            onClick={() => onHistory()}
          >
            <HistoryIcon
              aria-hidden="true"
              className="h-5 w-5 lg:h-4 lg:w-4"
            />
            History
          </button>
          <button
            className="hidden min-w-0 flex-1 flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium text-gray-500 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 lg:flex lg:flex-none lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-sm lg:focus-visible:ring-teal-300 lg:text-gray-400 lg:hover:bg-gray-800 lg:hover:text-white"
            onClick={() => onLogOut()}
          >
            <LogOut
              aria-hidden="true"
              className="h-5 w-5 lg:h-4 lg:w-4"
            />
            Log out
          </button>
        </nav>
      </div>
    </aside>
  );
}

export default Sidebar;
