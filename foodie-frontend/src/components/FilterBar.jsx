import { useRef } from "react";
import { motion } from "framer-motion";
import {
  FaHamburger,
  FaPizzaSlice,
  FaUtensils,
  FaFish,
  FaIceCream,
  FaArrowLeft,
  FaArrowRight
} from "react-icons/fa";

const FilterBar = ({ filter, setFilter }) => {

  const scrollRef = useRef();

  const cuisines = [
    { name: "All", icon: <FaUtensils /> },
    { name: "Indian", icon: <FaHamburger /> },
    { name: "Italian", icon: <FaPizzaSlice /> },
    { name: "Chinese", icon: <FaUtensils /> },
    { name: "Japanese", icon: <FaFish /> },
    { name: "Fast Food", icon: <FaHamburger /> },
    { name: "Desserts", icon: <FaIceCream /> }
  ];

  const scrollLeft = () => {
    scrollRef.current.scrollBy({
      left: -200,
      behavior: "smooth"
    });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({
      left: 200,
      behavior: "smooth"
    });
  };

  return (

    <div className="relative mb-8">

      {/* Left Scroll Button */}

      <button
        onClick={scrollLeft}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10 hover:bg-red-500 hover:text-white transition"
      >
        <FaArrowLeft />
      </button>

      {/* Filter Container */}

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-10 py-2"
      >

        {cuisines.map((cuisine) => {

          const isActive = filter === cuisine.name;

          return (

            <motion.button
              key={cuisine.name}
              onClick={() => setFilter(cuisine.name)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-5 py-2 rounded-full whitespace-nowrap font-semibold shadow-md transition-all duration-300
              
              ${
                isActive
                  ? "bg-red-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-red-100"
              }
              
              `}
            >

              {cuisine.icon}

              {cuisine.name}

            </motion.button>

          );
        })}

      </div>

      {/* Right Scroll Button */}

      <button
        onClick={scrollRight}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md p-2 rounded-full z-10 hover:bg-red-500 hover:text-white transition"
      >
        <FaArrowRight />
      </button>

    </div>

  );
};

export default FilterBar;