import { useState } from "react";

function AddExpense({ onAdd, balance }) {
  const today = new Date();
  const todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(todayString);
  const [paymentType, setPaymentType] = useState("cash");
  const [error, setError] = useState("");

  return (
    <section
      className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 shadow-xl shadow-black/20 sm:p-6"
      id="add-expense"
    >
      <h2 className="text-lg font-semibold">Add an expense</h2>
      <p className="mt-1 text-sm text-gray-400">Record a new transaction</p>
      <div className="mt-4 flex flex-col gap-4">
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Title
          <input
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            placeholder="What did you buy?"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Amount
          <input
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => {
              setAmount(e.target.value);
              setError("");
            }}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Category
          <select
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Canteen</option>
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Date
          <input
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            type="date"
            max={todayString}
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm font-medium text-gray-300">
          Paid by
          <select
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            value={paymentType}
            onChange={(e) => {
              setPaymentType(e.target.value);
              setError("");
            }}
          >
            <option value="cash">Cash</option>
            <option value="shop">Shop (pay later)</option>
          </select>
        </label>
      </div>
      <button
        className="mt-5 w-full cursor-pointer rounded-xl bg-teal-400 px-4 py-3 font-semibold text-gray-950 transition duration-150 hover:bg-teal-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/30 active:scale-95"
        onClick={() => {
          if (title.trim() === "") {
            setError("Please enter a title.");
            return;
          }
          if (Number(amount) <= 0) {
            setError("Amount must be greater than 0.");
            return;
          }
          if (paymentType === "cash" && Number(amount) > balance) {
            setError("Not enough money. Add money first.");
            return;
          }
          onAdd({
            id: Date.now(),
            title,
            amount: Number(amount),
            category,
            date,
            paymentType,
            ...(paymentType === "shop" ? { paid: false } : {}),
          });
          setTitle("");
          setAmount("");
          setDate(todayString);
          setPaymentType("cash");
          setError("");
        }}
      >
        + Add expense
      </button>
      {error && (
        <p className="mt-3 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}
    </section>
  );
}

export default AddExpense;