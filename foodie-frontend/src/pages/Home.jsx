import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaFire, FaStar } from "react-icons/fa";

import RestaurantCard from "../components/RestaurantCard";
import SearchBar from "../components/SearchBar";
import FilterBar from "../components/FilterBar";

const Home = () => {

  const [restaurants, setRestaurants] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Fetch restaurants from backend
  useEffect(() => {
    fetch("http://localhost:5000/api/restaurants")
      .then((res) => res.json())
      .then((data) => setRestaurants(data))
      .catch((error) => console.error("Error fetching restaurants:", error));
  }, []);

  const filteredRestaurants = restaurants.filter((r) => {

    const matchesSearch =
      r.name.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || r.cuisine === filter;

    return matchesSearch && matchesFilter;
  });

  const trendingRestaurants = restaurants.slice(0, 4);

  const topRatedRestaurants = restaurants
    .filter((r) => r.rating >= 4.5)
    .slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto p-6">

      {/* Hero Section */}

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl p-10 text-center mb-10"
      >

        <h1 className="text-4xl font-bold mb-4">
          Discover the Best Food Near You 🍔
        </h1>

        <p className="opacity-90">
          Explore restaurants, cuisines, and reviews from food lovers.
        </p>

      </motion.div>

      {/* Search + Filter */}

      <SearchBar search={search} setSearch={setSearch} />

      <FilterBar filter={filter} setFilter={setFilter} />

      {/* Search Results */}

      <h2 className="text-2xl font-semibold mt-10 mb-4">
        Restaurants
      </h2>

      {filteredRestaurants.length === 0 ? (

        <div className="text-center py-16 text-gray-500">
          No restaurants found 😢
        </div>

      ) : (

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

          {filteredRestaurants.map((restaurant) => (

            <motion.div
              key={restaurant._id}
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

      {/* Trending Restaurants */}

      <div className="mt-16">

        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">

          <FaFire className="text-red-500" />

          Trending Restaurants

        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {trendingRestaurants.map((restaurant) => (

            <RestaurantCard
              key={restaurant._id}
              restaurant={restaurant}
            />

          ))}

        </div>

      </div>

      {/* Top Rated */}

      <div className="mt-16">

        <h2 className="text-2xl font-semibold flex items-center gap-2 mb-6">

          <FaStar className="text-yellow-500" />

          Top Rated Restaurants

        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {topRatedRestaurants.map((restaurant) => (

            <RestaurantCard
              key={restaurant._id}
              restaurant={restaurant}
            />

          ))}

        </div>

      </div>

    </div>
  );
};

export default Home;