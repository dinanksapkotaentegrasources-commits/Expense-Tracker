import { getExpenseDate } from "../utils/expenseDate";
import {
  Bus,
  Coffee,
  ReceiptText,
  ShoppingBasket,
  Utensils,
} from "lucide-react";

function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="mt-5 rounded-2xl border border-dashed border-gray-200 px-6 py-10 text-center lg:border-gray-700">
        <ShoppingBasket aria-hidden="true" className="mx-auto h-12 w-12" />
        <p className="mt-3 text-sm text-gray-400">
          No expenses yet. Add your first one!
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-5 space-y-3">
      {[...expenses]
        .sort((a, b) => {
          const dateA = getExpenseDate(a);
          const dateB = getExpenseDate(b);
          return (dateB ? dateB.getTime() : 0) - (dateA ? dateA.getTime() : 0);
        })
        .map((e) => {
        const icons = {
          Food: Utensils,
          Travel: Bus,
          Bills: ReceiptText,
          Canteen: Coffee,
        };
        const CategoryIcon = icons[e.category];
        const date = getExpenseDate(e);
        const dateLabel = !date
          ? "Recent"
          : date.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            });
        const isShop = e.paymentType === "shop";
        const isPaid = e.paid === true;

        return (
          <li
            key={e.id}
            className="animate-row-in flex items-center gap-3 rounded-2xl bg-gray-50 p-4 transition duration-300 hover:-translate-y-0.5 hover:bg-violet-50 lg:bg-[#121212] lg:hover:bg-[#242424] sm:p-5"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-2xl lg:bg-teal-400/10">
              <CategoryIcon aria-hidden="true" className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-gray-900 lg:text-white">{e.title}</p>
              <p className="mt-1 text-sm text-gray-500">
                {e.category} · {dateLabel}
              </p>
              {isShop && (
                <span
                  className={`mt-2 inline-block rounded-full px-2 py-1 text-xs font-semibold ${isPaid ? "bg-teal-400/15 text-teal-300" : "bg-amber-300/15 text-amber-300"}`}
                >
                  {isPaid ? "Paid" : "Due"}
                </span>
              )}
            </div>
            <div className="shrink-0 text-right">
              <p className="font-bold text-gray-900 lg:text-white">Rs. {e.amount}</p>
              <button
                className="mt-1 cursor-pointer rounded-lg px-2 py-1 text-sm font-medium text-red-400 transition duration-150 hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-400/20 active:scale-95"
                onClick={() => {
                  if (window.confirm("Delete this expense?")) {
                    onDelete(e.id);
                  }
                }}
              >
                Delete
              </button>
            </div>
          </li>
        );
        })}
    </ul>
  );
}

export default ExpenseList;