function Filter({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {["All", "Food", "Travel", "Bills", "Canteen"].map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          aria-pressed={selected === name}
          className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-400/20 active:scale-95 ${selected === name
              ? "bg-teal-400 text-gray-950"
              : "bg-[#121212] text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default Filter;