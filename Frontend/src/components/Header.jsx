import React from "react";
import { Link, NavLink } from "react-router-dom";
import { authState } from "../store/authStore";
import bird from "../assets/bluebird.png";

const Header = () => {
  const { user, logout } = authState.use();
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-40 border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link
          to="/feed"
          className="flex items-center gap-2 select-none"
          style={{ color: "var(--primary)" }}
        >
          <img src={bird} alt="Tweety" className="block h-8 w-8 shrink-0" />
          <span className="text-xl font-bold leading-none">Tweety</span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <NavLink
            to="/feed"
            className={({ isActive }) =>
              isActive ? "link font-medium" : "link"
            }
          >
            Feed
          </NavLink>
          {user ? (
            <>
              <NavLink
                to={`/u/${user.username}`}
                className={({ isActive }) =>
                  isActive ? "link font-medium" : "link"
                }
              >
                Profile
              </NavLink>
              <button className="btn btn-secondary h-8" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "link font-medium" : "link"
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  isActive ? "link font-medium" : "link"
                }
              >
                Signup
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
