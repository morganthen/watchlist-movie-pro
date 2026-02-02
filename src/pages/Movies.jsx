import { useEffect, useState } from "react";
import Movie from "../components/Movie";
import Button from "../components/Button";
import { useWatchlist } from "../contexts/WatchlistContext";

const KEY = import.meta.env.VITE_MOVIE_API_KEY;

function Movies() {
  // const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  // const [results, setResults] = useState([]);

  const { watchlist, dispatch, query, results } = useWatchlist();

  useEffect(() => {
    if (query.length < 3) {
      dispatch({ type: "search/setResults", payload: [] });
      setError("");
      return;
    }

    const contoller = new AbortController(); //this of this like creating a cancel buttong

    async function fetchData() {
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `https://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
          {
            signal: contoller.signal,
          }, // then we connect the cancel button to the fetch call
        );
        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = await res.json();
        if (data.Response === "False") {
          throw new Error(data.Error); // Usually "Movie not found!"
        }

        // 2. If it passed that check, set the results
        dispatch({ type: "search/setResults", payload: data.Search });
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();

    //cleanup function

    return function () {
      contoller.abort();
    };
  }, [query]);

  console.log(results);

  return (
    <div className="p-10 text-white text-3xl">
      <div className="flex justify-center mb-10">
        <input
          type="text"
          value={query}
          onChange={(e) =>
            dispatch({ type: "search/setQuery", payload: e.target.value })
          }
          className="bg-black-100 p-2 w-130 border border-gray-800 rounded"
          placeholder="start typing to search for your movie..."
        ></input>
      </div>
      <div>
        {isLoading && (
          <p className="text-emerald-500 animate-pulse">Loading movies...</p>
        )}

        {!isLoading && error && (
          <p className="text-rose-500 bg-rose-500/10 px-6 py-4 rounded-xl border border-rose-500/20 text-xl">
            ❌ {error}
          </p>
        )}

        {!isLoading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {results?.map((movie) => {
              const isAdded = watchlist.some(
                (item) => item.imdbID === movie.imdbID,
              );
              return (
                <Movie
                  key={movie.imdbID}
                  imdbID={movie.imdbID}
                  title={movie.Title}
                  year={movie.Year}
                  poster={movie.Poster}
                >
                  <Button
                    type={isAdded ? "added" : "add"}
                    onClick={() =>
                      !isAdded &&
                      dispatch({ type: "ADD_MOVIE", payload: movie })
                    }
                  >
                    {isAdded ? (
                      <span className="flex items-center gap-2">
                        <span className="text-emerald-500">✓</span> Added to
                        Watchlist
                      </span>
                    ) : (
                      "Add to Watchlist"
                    )}
                  </Button>
                </Movie>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default Movies;
