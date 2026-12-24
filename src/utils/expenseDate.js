export function getExpenseDate(expense) {
  let date;

  if (expense.date) {
    const parts = expense.date.split("-");
    date = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2]),
    );
  } else {
    date = new Date(Number(expense.id));
  }

  return Number.isNaN(date.getTime()) ? null : date;
}

export function getExpenseDateKey(expense) {
  const date = getExpenseDate(expense);
  if (!date) return "";

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}
