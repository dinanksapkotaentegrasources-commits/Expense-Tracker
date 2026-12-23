function Filter({ selected, onSelect }) {
  return (
    <div className="mt-4 flex gap-2">
      {["All", "Food", "Travel", "Bills","Canteen"].map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`cursor-pointer rounded border px-3 py-1 ${
            selected === name ? "bg-indigo-600 text-white" : ""
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default Filter;