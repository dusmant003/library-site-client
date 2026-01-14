import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // 🔥 BODY SCROLL LOCK (mobile menu open pe)
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  const navLink = (path, label) => (
    <Link
      to={path}
      onClick={() => setMenuOpen(false)}
      className={`block text-lg font-medium transition-all duration-300
        ${
          location.pathname === path
            ? "text-white"
            : "text-white/80 hover:text-white"
        }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      {/* 🔥 NAVBAR */}
      <nav className="absolute top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4 py-5 flex justify-between items-center">
          
          {/* LOGO */}
          <Link to="/" className="text-2xl font-bold text-white">
            📚 Library
          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            {navLink("/", "Home")}
            {navLink("/books", "Books")}
            {navLink("/my-books", "My Books")}
            {navLink("/about", "About")}
            {navLink("/contact", "Contact")}

            <Link
              to="/admin"
              className="ml-4 px-5 py-2 rounded-xl font-semibold
                bg-gradient-to-r from-blue-600 to-indigo-600
                text-white shadow-lg
                transform transition-all duration-300
                hover:scale-110 hover:shadow-2xl hover:-translate-y-1"
            >
              Admin Login
            </Link>
          </div>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-3xl text-white"
          >
            ☰
          </button>
        </div>
      </nav>

      {/* 🔥 MOBILE OVERLAY MENU (FIXED & FULLSCREEN) */}
      <div
        className={`fixed inset-0 z-[999] bg-black/80 backdrop-blur-lg
        transition-all duration-300
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={() => setMenuOpen(false)}
          className="absolute top-6 right-6 text-white text-4xl"
        >
          ✕
        </button>

        {/* MENU ITEMS */}
        <div className="h-full flex flex-col items-center justify-center gap-6">
          {navLink("/home", "Home")}
          {navLink("/books", "Books")}
          {navLink("/my-books", "My Books")}
          {navLink("/about", "About")}
          {navLink("/contact", "Contact")}

          <Link
            to="/admin"
            onClick={() => setMenuOpen(false)}
            className="mt-6 px-6 py-3 rounded-xl
              bg-gradient-to-r from-blue-600 to-indigo-600
              text-white font-semibold shadow-lg
              transform transition-all duration-300 active:scale-95"
          >
            Admin Login
          </Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
