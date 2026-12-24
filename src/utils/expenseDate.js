export function getRecordDate(record) {
  let date;

  if (record.date) {
    const parts = record.date.split("-");
    date = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2]),
    );
  } else {
    date = new Date(Number(record.id));
  }

  return Number.isNaN(date.getTime()) ? null : date;
}

export function getExpenseDate(expense) {
  return getRecordDate(expense);
}

export function getExpenseDateKey(expense) {
  const date = getExpenseDate(expense);
  if (!date) return "";

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getMonthKey(record) {
  const date = getRecordDate(record);
  if (!date) return "";

  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function getDateString(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function getMonthLabel(monthKey) {
  const parts = monthKey.split("-");
  const date = new Date(Number(parts[0]), Number(parts[1]) - 1, 1);
  return date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
}
