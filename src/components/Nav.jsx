import { Link, NavLink } from "react-router-dom";

function Nav() {
  const linkStyles = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition-all ${
      isActive ? "bg-emerald-500 text-white" : "text-zinc-400 hover:text-white"
    }`;

  return (
    <nav className="flex items-center justify-between py-6 px-10 bg-zinc-900 border-b border-zinc-800">
      <Link
        to="/"
        className="text-2xl font-black tracking-tighter text-emerald-500 hover:opacity-80 transition-opacity"
      >
        WATCHLIST<span className="text-white">PRO</span>
      </Link>
      <ul className="flex gap-4 font-semibold text-sm uppercase tracking-widest">
        <li>
          <NavLink to="/" className={linkStyles}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/movies" className={linkStyles}>
            Search
          </NavLink>
        </li>
        <li>
          <NavLink to="/watchlist" className={linkStyles}>
            My List
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
