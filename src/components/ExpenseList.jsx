function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="mt-4 text-gray-500">No expenses yet.</p>;
  }

  return (
    <ul className="mt-4">
      {expenses.map((e) => (
        <li key={e.id} className="flex items-center justify-between border-b py-2">
          <span>
            {e.title} ({e.category})
          </span>
          <span>
            Rs. {e.amount}
            <button
              className="ml-3 cursor-pointer text-red-600"
              onClick={() => onDelete(e.id)}
            >
              Delete
            </button>
          </span>
        </li>
      ))}
    </ul>
  );
}

export default ExpenseList;