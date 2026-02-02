import Button from "./Button";

function Movie({ title, year, poster, children }) {
  // Placeholder for when a movie has no poster image
  const fallbackPoster = "https://placehold.co/600x400/png";

  return (
    <div className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-900/20 hover:-translate-y-2">
      {/* Poster Container */}
      <div className="relative aspect-2/3 overflow-hidden">
        <img
          src={poster !== "N/A" ? poster : fallbackPoster}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="mb-4">
          <h1 className="text-lg font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
            {title}
          </h1>
          <p className="text-zinc-500 text-sm font-medium">{year}</p>
        </div>
        {children}
      </div>
    </div>
  );
}

export default Movie;
