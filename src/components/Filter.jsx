function Filter({ selected, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2">
      {["All", "Food", "Travel", "Bills", "Canteen"].map((name) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          aria-pressed={selected === name}
          className={`cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-100 active:scale-95 lg:focus-visible:ring-teal-400/20 ${selected === name
              ? "bg-violet-600 text-white lg:bg-teal-400 lg:text-gray-950"
              : "bg-gray-100 text-gray-600 hover:bg-violet-50 hover:text-violet-700 lg:bg-[#121212] lg:text-gray-400 lg:hover:bg-gray-800 lg:hover:text-white"
            }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default Filter;