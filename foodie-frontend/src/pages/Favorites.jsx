import { useState } from "react";
import { motion } from "framer-motion";
import { FaHeart, FaSearch, FaSortAmountDown } from "react-icons/fa";

import RestaurantCard from "../components/RestaurantCard";
import restaurants from "../data/restaurants";

const Favorites = () => {

  const [favorites, setFavorites] = useState(restaurants.slice(0, 4));
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("rating");

  const clearFavorites = () => {
    setFavorites([]);
  };

  const filteredFavorites = favorites
    .filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "rating") {
        return b.rating - a.rating;
      }
      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* Page Header */}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center md:justify-between mb-8"
      >

        <h1 className="text-3xl font-bold flex items-center gap-2">

          <FaHeart className="text-red-500" />

          Favorite Restaurants

        </h1>

        {/* Clear Button */}

        {favorites.length > 0 && (
          <button
            onClick={clearFavorites}
            className="mt-3 md:mt-0 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Clear Favorites
          </button>
        )}

      </motion.div>

      {/* Controls Section */}

      {favorites.length > 0 && (

        <div className="flex flex-col md:flex-row gap-4 mb-8">

          {/* Search */}

          <div className="flex items-center border rounded-lg px-3 py-2 w-full md:w-80">

            <FaSearch className="text-gray-400 mr-2" />

            <input
              type="text"
              placeholder="Search favorites..."
              className="outline-none w-full"
              value={search}
              onChange={(e)=>setSearch(e.target.value)}
            />

          </div>

          {/* Sort */}

          <div className="flex items-center border rounded-lg px-3 py-2">

            <FaSortAmountDown className="text-gray-400 mr-2" />

            <select
              value={sort}
              onChange={(e)=>setSort(e.target.value)}
              className="outline-none"
            >
              <option value="rating">Sort by Rating</option>
              <option value="name">Sort by Name</option>
            </select>

          </div>

        </div>

      )}

      {/* Empty State */}

      {filteredFavorites.length === 0 ? (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >

          <FaHeart className="text-5xl text-gray-300 mx-auto mb-4" />

          <h2 className="text-xl font-semibold text-gray-600">
            No favorite restaurants yet
          </h2>

          <p className="text-gray-500">
            Explore restaurants and add them to favorites ❤️
          </p>

        </motion.div>

      ) : (

        /* Favorites Grid */

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 }
            }
          }}
          className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >

          {filteredFavorites.map((restaurant) => (

            <motion.div
              key={restaurant.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
            >

              <RestaurantCard restaurant={restaurant} />

            </motion.div>

          ))}

        </motion.div>

      )}

    </div>
  );
};

export default Favorites;