import { createContext, useContext, useEffect, useReducer } from "react";

const initialState = {
  watchlist: JSON.parse(localStorage.getItem("watchlist")) || [],
  query: "",
  results: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_MOVIE":
      const movieExists = state.watchlist.find(
        (movie) => movie.imdbID === action.payload.imdbID,
      );
      if (movieExists) return state;

      return { ...state, watchlist: [...state.watchlist, action.payload] };
    case "DELETE_MOVIE":
      return {
        ...state,
        watchlist: state.watchlist.filter(
          (movie) => movie.imdbID !== action.payload,
        ),
      };
    case "search/setResults":
      return { ...state, results: action.payload };
    case "search/setQuery":
      return { ...state, query: action.payload };

    default:
      throw new Error("Unknown action type");
  }
}

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [{ watchlist, query, results }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  return (
    <WatchlistContext.Provider value={{ watchlist, dispatch, query, results }}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const context = useContext(WatchlistContext);
  if (context === undefined) throw new Error("used outside provider");
  return context;
}
