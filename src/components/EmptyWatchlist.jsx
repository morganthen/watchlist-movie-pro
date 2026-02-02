function EmptyWatchlist() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-zinc-500">
      <p className="text-2xl font-medium">
        Your watchlist is looking a bit lonely...
      </p>
      <p className="text-sm">
        Go back to the search page to add some cinematic gems!
      </p>
    </div>
  );
}

export default EmptyWatchlist;
