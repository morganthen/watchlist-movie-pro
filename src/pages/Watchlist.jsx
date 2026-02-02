import Button from "../components/Button";
import EmptyWatchlist from "../components/EmptyWatchlist";
import Movie from "../components/Movie";
import { useWatchlist } from "../contexts/WatchlistContext";

function Watchlist() {
  const { watchlist, dispatch } = useWatchlist();

  if (watchlist.length === 0) {
    return <EmptyWatchlist />;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {watchlist?.map((movie) => (
        <Movie
          key={movie.imdbID}
          imdbID={movie.imdbID}
          title={movie.Title}
          year={movie.Year}
          poster={movie.Poster}
        >
          <Button
            onClick={() => {
              dispatch({ type: "DELETE_MOVIE", payload: movie.imdbID });
            }}
            type="delete"
          >
            Remove from watchlist
          </Button>
        </Movie>
      ))}
    </div>
  );
}

export default Watchlist;
