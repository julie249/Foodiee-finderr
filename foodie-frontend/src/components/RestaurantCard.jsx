import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaHeart,
  FaRegHeart,
  FaStar,
  FaClock,
  FaUtensils
} from "react-icons/fa";

const RestaurantCard = ({ restaurant }) => {

  const [favorite, setFavorite] = useState(false);

  const toggleFavorite = (e) => {
    e.preventDefault(); // prevent link navigation
    setFavorite(!favorite);
  };

  return (

    <Link to={`/restaurant/${restaurant.id}`}>

      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition relative"
      >

        {/* Image Section */}

        <div className="relative overflow-hidden">

          <motion.img
            src={restaurant.image}
            alt={restaurant.name}
            className="w-full h-48 object-cover"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
          />

          {/* Gradient overlay */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

          {/* Favorite Button */}

          <button
            onClick={toggleFavorite}
            className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-md"
          >
            {favorite ? (
              <FaHeart className="text-red-500" />
            ) : (
              <FaRegHeart className="text-gray-600" />
            )}
          </button>

          {/* Cuisine Badge */}

          <div className="absolute bottom-3 left-3 bg-white/90 text-sm px-3 py-1 rounded-full flex items-center gap-1">

            <FaUtensils />

            {restaurant.cuisine}

          </div>

        </div>

        {/* Info Section */}

        <div className="p-4 space-y-2">

          <h2 className="text-lg font-bold">
            {restaurant.name}
          </h2>

          {/* Rating */}

          <div className="flex items-center gap-2 text-yellow-500">

            <FaStar />

            <span className="font-semibold">
              {restaurant.rating}
            </span>

            <span className="text-gray-500 text-sm">
              ({restaurant.reviews || 120} reviews)
            </span>

          </div>

          {/* Delivery + Price */}

          <div className="flex justify-between text-gray-600 text-sm">

            <div className="flex items-center gap-1">

              <FaClock />

              <span>
                {restaurant.time || "25-35 min"}
              </span>

            </div>

            <span>
              {restaurant.price || "$$"}
            </span>

          </div>

        </div>

      </motion.div>

    </Link>

  );
};

export default RestaurantCard;