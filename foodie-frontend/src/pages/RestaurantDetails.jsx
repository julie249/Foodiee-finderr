import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

import {
  FaStar,
  FaHeart,
  FaMapMarkerAlt,
  FaUtensils
} from "react-icons/fa";

import ReviewCard from "../components/ReviewCard";

const RestaurantDetails = () => {

  const { id } = useParams();

  const [restaurant, setRestaurant] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState("");
  const [favorite, setFavorite] = useState(false);

  // Fetch restaurant and reviews
  useEffect(() => {

    fetch("http://localhost:5000/api/restaurants")
      .then(res => res.json())
      .then(data => {
        const found = data.find(r => r._id === id);
        setRestaurant(found);
      });

    fetch(`http://localhost:5000/api/reviews/${id}`)
      .then(res => res.json())
      .then(data => setReviews(data));

  }, [id]);

  // Add review to database
  const addReview = async () => {

    if (newReview.trim() === "") return;

    const reviewData = {
      restaurantId: id,
      name: "User",
      comment: newReview,
      rating: 5
    };

    const res = await fetch(
      "http://localhost:5000/api/reviews",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reviewData)
      }
    );

    const savedReview = await res.json();

    setReviews([...reviews, savedReview]);
    setNewReview("");

  };

  if (!restaurant) {
    return (
      <h2 className="p-6 text-center text-xl">
        Loading restaurant...
      </h2>
    );
  }

  return (

    <div className="max-w-6xl mx-auto p-6">

      {/* HERO IMAGE */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >

        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-96 object-cover rounded-xl"
        />

        <div className="absolute inset-0 bg-black/30 rounded-xl"></div>

        <div className="absolute bottom-6 left-6 text-white">

          <h1 className="text-4xl font-bold">
            {restaurant.name}
          </h1>

          <p className="mt-1 opacity-90">
            {restaurant.cuisine}
          </p>

        </div>

        <button
          onClick={()=>setFavorite(!favorite)}
          className="absolute top-6 right-6 bg-white p-3 rounded-full shadow-lg"
        >

          <FaHeart
            className={
              favorite
                ? "text-red-500"
                : "text-gray-400"
            }
          />

        </button>

      </motion.div>

      {/* RESTAURANT INFO */}

      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="mt-6 grid md:grid-cols-3 gap-6"
      >

        <div className="flex items-center gap-2 text-lg">

          <FaStar className="text-yellow-500" />

          {restaurant.rating} Rating

        </div>

        <div className="flex items-center gap-2 text-lg">

          <FaMapMarkerAlt className="text-red-500" />

          Downtown City

        </div>

        <div className="flex items-center gap-2 text-lg">

          <FaUtensils className="text-green-500" />

          Dine-in • Takeaway • Delivery

        </div>

      </motion.div>

      {/* ABOUT */}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-6 text-gray-700 leading-relaxed"
      >

        Enjoy delicious food with a cozy ambience. This restaurant is known
        for its authentic flavors, friendly staff, and a welcoming
        atmosphere perfect for families, friends, and celebrations.

      </motion.p>

      {/* MENU PREVIEW */}

      <div className="mt-10">

        <h2 className="text-2xl font-semibold mb-4">
          Popular Dishes
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {["Pasta", "Burger", "Pizza"].map((dish, i) => (

            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow rounded-xl p-4"
            >

              <img
                src="https://source.unsplash.com/400x300/?food"
                className="rounded-lg mb-3"
              />

              <h3 className="font-semibold">
                {dish}
              </h3>

              <p className="text-sm text-gray-500">

                Delicious and freshly prepared.

              </p>

            </motion.div>

          ))}

        </div>

      </div>

      {/* REVIEWS */}

      <div className="mt-12">

        <h2 className="text-2xl font-semibold mb-4">
          Customer Reviews
        </h2>

        {reviews.length === 0 && (
          <p className="text-gray-500">
            No reviews yet
          </p>
        )}

        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible:{
              transition:{
                staggerChildren:0.2
              }
            }
          }}
        >

          {reviews.map((review) => (

            <motion.div
              key={review._id}
              variants={{
                hidden:{opacity:0,y:20},
                visible:{opacity:1,y:0}
              }}
            >

              <ReviewCard review={review} />

            </motion.div>

          ))}

        </motion.div>

      </div>

      {/* ADD REVIEW */}

      <div className="mt-8 flex gap-2">

        <input
          type="text"
          placeholder="Write a review..."
          value={newReview}
          onChange={(e)=>setNewReview(e.target.value)}
          className="border p-3 rounded-lg flex-1"
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={addReview}
          className="bg-red-500 text-white px-6 rounded-lg"
        >

          Post

        </motion.button>

      </div>

    </div>

  );

};

export default RestaurantDetails;