import React, { useState, useEffect, useRef } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close on ESC
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEsc);

    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* BRAND */}
        <h1 className="text-xl font-bold text-pink-600">
          Cancer Awareness
        </h1>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex space-x-6 text-gray-600">
          <a href="#home" className="hover:text-pink-500">Home</a>
          <a href="#quotes" className="hover:text-pink-500">Quotes</a>
          <a href="#contact" className="hover:text-pink-500">Contact</a>
        </nav>

        {/* MOBILE ICON */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl text-gray-700"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm md:hidden"></div>
      )}

      {/* MOBILE MENU PANEL */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 md:hidden
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="p-6 flex flex-col space-y-6 text-gray-700 text-lg">

          <a
            href="#home"
            onClick={closeMenu}
            className="hover:text-pink-500"
          >
            Home
          </a>

          <a
            href="#quotes"
            onClick={closeMenu}
            className="hover:text-pink-500"
          >
            Quotes
          </a>

          <a
            href="#contact"
            onClick={closeMenu}
            className="hover:text-pink-500"
          >
            Contact
          </a>

          <hr />

          {/* EXTRA FEATURES */}
          <button
            className="w-full bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition"
            onClick={() => {
              alert("Support message sent!");
              closeMenu();
            }}
          >
            Support Now
          </button>

          <button
            className="w-full border border-gray-400 py-2 rounded-lg hover:bg-gray-100"
            onClick={closeMenu}
          >
            Close Menu
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;
