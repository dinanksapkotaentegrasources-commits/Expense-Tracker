import { useState } from "react";
import { getMonthKey, getDateString } from "../utils/expenseDate";

function AddMoney({ onAdd, onUndo, currentMonthIncome, balance }) {
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const today = new Date();
  const currentMonth = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;
  const lastEntry = [...currentMonthIncome]
    .sort((a, b) => Number(b.id) - Number(a.id))[0];

  return (
    <section className="animate-card-in rounded-2xl bg-[#1c1c1e] p-5 text-white shadow-xl shadow-black/20 sm:p-6">
      <h2 className="text-lg font-semibold">Add money</h2>
      <p className="mt-1 text-sm text-gray-400">Add money to your wallet</p>

      <div className="mt-4 flex flex-col gap-4">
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
          Note <span className="text-gray-400">(optional)</span>
          <input
            className="rounded-xl border border-gray-700 bg-[#121212] px-4 py-3 text-white outline-none transition placeholder:text-gray-600 focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10"
            placeholder="For example: Salary"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </label>
      </div>

      <button
        className="mt-5 w-full cursor-pointer rounded-xl bg-teal-400 px-4 py-3 font-semibold text-gray-950 transition duration-150 hover:bg-teal-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/30 active:scale-95"
        onClick={() => {
          if (Number(amount) <= 0) {
            setError("Amount must be greater than 0.");
            return;
          }

          onAdd({
            id: Date.now(),
            amount: Number(amount),
            note: note.trim(),
            date: getDateString(today),
          });
          setAmount("");
          setNote("");
          setError("");
        }}
      >
        + Add money
      </button>

      {error && (
        <p className="mt-3 text-sm text-red-400" role="alert">
          {error}
        </p>
      )}

      <button
        className="mt-3 w-full cursor-pointer rounded-xl border border-gray-700 px-4 py-3 font-medium text-gray-300 transition hover:bg-gray-800 hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/20 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        disabled={!lastEntry}
        onClick={() => {
          if (!lastEntry || getMonthKey(lastEntry) !== currentMonth) return;
          if (balance - Number(lastEntry.amount) < 0) {
            setError("Cannot undo. Your balance would be negative.");
            return;
          }
          if (window.confirm("Undo the last money added this month?")) {
            onUndo(lastEntry.id);
            setError("");
          }
        }}
      >
        Undo last added money
      </button>
    </section>
  );
}

export default AddMoney;
