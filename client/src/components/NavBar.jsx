import React from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "../MovieLogo.png";

function NavBar() {
  return (
    <nav className="sticky top-0 z-50 bg-[#020617]/90 backdrop-blur-md border-b border-gray-800">
      <div className="flex items-center justify-between px-8 py-4">

        <div className="flex items-center gap-3">
          <Link to="/">
            <img
              src={Logo}
              alt="MovieVerse"
              className="w-9 h-9 object-contain"
            />
          </Link>
          <span className="text-xl font-bold text-white tracking-wide">
            MovieVerse
          </span>
        </div>


        <div className="flex items-center gap-10">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `text-sm font-semibold uppercase tracking-wide transition-all
              ${
                isActive
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:text-blue-400"
              }`
            }
          >
            Movies
          </NavLink>

          <NavLink
            to="/watchlist"
            className={({ isActive }) =>
              `text-sm font-semibold uppercase tracking-wide transition-all
              ${
                isActive
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:text-blue-400"
              }`
            }
          >
            Watchlist
          </NavLink>

          <NavLink
            to="/recommend"
            className={({ isActive }) =>
              `text-sm font-semibold uppercase tracking-wide transition-all
              ${
                isActive
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:text-blue-400"
              }`
            }
          >
            AI Recommendations
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default NavBar;
