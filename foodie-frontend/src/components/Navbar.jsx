import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBars,
  FaTimes,
  FaSearch,
  FaHeart,
  FaBell,
  FaUserCircle
} from "react-icons/fa";

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const location = useLocation();

  const handleLogout = () => {
    alert("Logout feature will be connected to backend later.");
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Favorites", path: "/favorites" },
    { name: "Login", path: "/login" },
    { name: "Signup", path: "/signup" }
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-red-500/90 text-white shadow-lg">

      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-2xl font-bold flex items-center gap-2"
        >
          🍔 Foodie Finder
        </motion.h1>

        {/* Search Bar (Desktop) */}

        <div className="hidden md:flex items-center bg-white rounded-full px-3 py-1 text-black">

          <FaSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search restaurants..."
            className="outline-none px-2 py-1 text-sm"
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>

        {/* Desktop Navigation */}

        <div className="hidden md:flex items-center gap-6">

          {navLinks.map((link)=>(
            <Link
              key={link.name}
              to={link.path}
              className={`font-medium transition ${
                location.pathname === link.path
                  ? "underline"
                  : "hover:underline"
              }`}
            >
              {link.name}
            </Link>
          ))}

          {/* Icons */}

          <FaHeart className="cursor-pointer hover:scale-110 transition" />

          <FaBell className="cursor-pointer hover:scale-110 transition" />

          <FaUserCircle className="text-2xl cursor-pointer" />

          {/* Logout */}

          <button
            onClick={handleLogout}
            className="bg-white text-red-500 px-3 py-1 rounded hover:bg-gray-100 transition"
          >
            Logout
          </button>

        </div>

        {/* Mobile Menu Button */}

        <button
          className="md:hidden text-xl"
          onClick={toggleMenu}
        >
          {menuOpen ? <FaTimes/> : <FaBars/>}
        </button>

      </div>

      {/* Mobile Sliding Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
            className="fixed top-0 right-0 h-full w-64 bg-red-500 shadow-lg p-6 flex flex-col gap-6"
          >

            {/* Search */}

            <div className="flex items-center bg-white rounded-full px-3 py-1 text-black">

              <FaSearch className="text-gray-500" />

              <input
                type="text"
                placeholder="Search..."
                className="outline-none px-2 py-1 text-sm"
              />

            </div>

            {/* Links */}

            {navLinks.map((link)=>(
              <Link
                key={link.name}
                to={link.path}
                onClick={()=>setMenuOpen(false)}
                className="text-lg hover:underline"
              >
                {link.name}
              </Link>
            ))}

            <button
              onClick={handleLogout}
              className="bg-white text-red-500 px-3 py-2 rounded"
            >
              Logout
            </button>

          </motion.div>

        )}

      </AnimatePresence>

    </nav>
  );
};

export default Navbar;