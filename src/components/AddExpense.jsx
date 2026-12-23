import { useState } from "react";

function AddExpense({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  return (
    <div className="mt-4 flex flex-col gap-2">
      <input
        className="rounded border p-2"
        placeholder="What did you buy?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        className="rounded border p-2"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select
        className="rounded border p-2"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Food</option>
        <option>Travel</option>
        <option>Bills</option>
        <option>Canteen</option>
      </select>
      <button
        className="cursor-pointer rounded bg-indigo-600 p-2 text-white"
        onClick={() => {
          if (title.trim() === "" || Number(amount) <= 0) return;
          onAdd({ id: Date.now(), title, amount: Number(amount), category });
          setTitle("");
          setAmount("");
        }}
      >
        Add expense
      </button>
    </div>
  );
}

export default AddExpense;