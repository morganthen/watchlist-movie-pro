import { Link } from "react-router-dom";

export default function Homepage() {
  return (
    <main className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl md:text-8xl font-black text-white mb-6 leading-tight">
        TRACK EVERY <br />
        <span className="text-emerald-500">CINEMATIC</span> MOMENT.
      </h1>
      <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mb-10">
        The ultimate tool for movie lovers. Search thousands of titles, view
        details, and curate your personal watchlist with ease.
      </p>
      <Link
        to="/movies"
        className="bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-5 rounded-full text-xl font-bold transition-transform hover:scale-105 shadow-xl shadow-emerald-900/20"
      >
        Start Your Watchlist
      </Link>
    </main>
  );
}
