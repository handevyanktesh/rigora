import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? "bg-cyan-500/15 text-cyan-300"
        : "text-slate-300 hover:text-white hover:bg-slate-800/70"
    }`;

  const closeMenu = () => setMobileOpen(false);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-slate-950/85 border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-md shadow-cyan-500/20">
              <svg className="w-5 h-5 text-slate-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:to-white transition-all">
              Rigora
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            <NavLink to="/products" className={navLinkClass}>Products</NavLink>
            {user ? (
              <>
                <NavLink to="/builds" className={navLinkClass}>Builds</NavLink>
                <NavLink to="/ai-builder" className={navLinkClass}>AI Builder</NavLink>
                <NavLink to="/wishlist" className={navLinkClass}>Wishlist</NavLink>
                <NavLink to="/cart" className={navLinkClass}>Cart</NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink>
                {user.role === "admin" && (
                  <NavLink to="/admin" className={navLinkClass}>Admin</NavLink>
                )}
                <div className="h-5 w-px bg-slate-800 mx-2" />
                <span className="text-xs text-slate-400 px-2">
                  {user.name}
                  {user.role === "admin" && (
                    <span className="ml-1.5 px-1.5 py-0.5 text-[10px] font-semibold uppercase rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                      Admin
                    </span>
                  )}
                </span>
                <button
                  onClick={handleLogout}
                  className="ml-1 text-sm font-medium bg-slate-800 hover:bg-red-500/20 hover:text-red-300 text-slate-300 border border-slate-700 hover:border-red-500/40 px-3 py-1.5 rounded-lg transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2 ml-2">
                <NavLink to="/login" className={navLinkClass}>Login</NavLink>
                <Link
                  to="/register"
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm px-4 py-1.5 rounded-lg transition-colors"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              {mobileOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-950 px-4 py-3 flex flex-col gap-1">
          <NavLink to="/products" onClick={closeMenu} className={navLinkClass}>Products</NavLink>
          {user ? (
            <>
              <NavLink to="/builds" onClick={closeMenu} className={navLinkClass}>Builds</NavLink>
              <NavLink to="/ai-builder" onClick={closeMenu} className={navLinkClass}>AI Builder</NavLink>
              <NavLink to="/wishlist" onClick={closeMenu} className={navLinkClass}>Wishlist</NavLink>
              <NavLink to="/cart" onClick={closeMenu} className={navLinkClass}>Cart</NavLink>
              <NavLink to="/dashboard" onClick={closeMenu} className={navLinkClass}>Dashboard</NavLink>
              {user.role === "admin" && (
                <NavLink to="/admin" onClick={closeMenu} className={navLinkClass}>Admin</NavLink>
              )}
              <div className="border-t border-slate-800 my-2 pt-2 flex items-center justify-between px-3">
                <span className="text-sm text-slate-400">Signed in as {user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-red-400 hover:text-red-300"
                >
                  Logout
                </button>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu} className={navLinkClass}>Login</NavLink>
              <NavLink to="/register" onClick={closeMenu} className={navLinkClass}>Register</NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
