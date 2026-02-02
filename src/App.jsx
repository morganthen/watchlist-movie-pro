import { BrowserRouter, Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Homepage from "./pages/Homepage";
import Movies from "./pages/Movies";
import Watchlist from "./pages/Watchlist";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950">
      <BrowserRouter>
        <Nav />
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="movies" element={<Movies />} />
          <Route path="watchlist" element={<Watchlist />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}
