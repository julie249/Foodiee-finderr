import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes } from "react-icons/fa";

const SearchBar = ({ search, setSearch }) => {

  const [focused, setFocused] = useState(false);

  const suggestions = [
    "Pizza",
    "Burger",
    "Indian Food",
    "Chinese Food",
    "Desserts",
    "Italian Pasta"
  ];

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(search.toLowerCase())
  );

  const clearSearch = () => {
    setSearch("");
  };

  const handleSuggestionClick = (item) => {
    setSearch(item);
  };

  return (

    <div className="relative mb-6 max-w-xl mx-auto">

      {/* Search Input */}

      <motion.div
        animate={{
          boxShadow: focused
            ? "0px 0px 10px rgba(239,68,68,0.5)"
            : "0px 0px 0px rgba(0,0,0,0)"
        }}
        className="flex items-center bg-white border rounded-full px-4 py-2 shadow-sm"
      >

        <FaSearch className="text-gray-400 mr-2" />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(()=>setFocused(false),150)}
          placeholder="Search restaurants, cuisines..."
          className="w-full outline-none text-sm"
        />

        {search && (
          <button
            onClick={clearSearch}
            className="text-gray-400 hover:text-red-500"
          >
            <FaTimes />
          </button>
        )}

      </motion.div>

      {/* Suggestions Dropdown */}

      <AnimatePresence>

        {focused && search && filteredSuggestions.length > 0 && (

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute w-full bg-white border mt-2 rounded-lg shadow-lg z-20"
          >

            {filteredSuggestions.map((item, index) => (

              <div
                key={index}
                onClick={() => handleSuggestionClick(item)}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
              >

                <FaSearch className="text-gray-400 text-sm" />

                {item}

              </div>

            ))}

          </motion.div>

        )}

      </AnimatePresence>

    </div>

  );
};

export default SearchBar;