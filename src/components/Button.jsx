function Button({ children, onClick, type }) {
  const base =
    "w-full py-3 text-white text-sm font-bold rounded-xl transition-all active:scale-95 flex items-center justify-center gap-2";

  const variations = {
    add: "bg-zinc-800 hover:bg-emerald-600",
    delete:
      "bg-zinc-900 border border-red-900/30 text-red-500 hover:bg-red-600 hover:text-white",
    added: "bg-zinc-900 text-zinc-500 cursor-default border border-zinc-800",
  };
  return (
    <>
      <button
        className={`${base} ${variations[type] || variations.add}`}
        onClick={onClick}
      >
        {children}
      </button>
    </>
  );
}

export default Button;
