import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaStar,
  FaRegStar,
  FaThumbsUp,
  FaReply,
  FaUserCircle
} from "react-icons/fa";

const ReviewCard = ({ review }) => {

  const [likes, setLikes] = useState(review.likes || 0);
  const [liked, setLiked] = useState(false);

  const handleLike = () => {
    if (!liked) {
      setLikes(likes + 1);
      setLiked(true);
    } else {
      setLikes(likes - 1);
      setLiked(false);
    }
  };

  const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      stars.push(
        i <= rating ? (
          <FaStar key={i} />
        ) : (
          <FaRegStar key={i} />
        )
      );
    }

    return stars;
  };

  return (

    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25 }}
      className="bg-white border rounded-xl p-4 mb-4 shadow-sm hover:shadow-md transition"
    >

      {/* User Section */}

      <div className="flex items-center gap-3 mb-3">

        <FaUserCircle className="text-3xl text-gray-500" />

        <div>

          <h3 className="font-semibold">
            {review.name}
          </h3>

          <p className="text-xs text-gray-500">
            {review.time || "2 days ago"}
          </p>

        </div>

      </div>

      {/* Rating */}

      <div className="flex text-yellow-500 mb-2">

        {renderStars(review.rating || 4)}

      </div>

      {/* Comment */}

      <p className="text-gray-700 text-sm mb-3">

        {review.comment}

      </p>

      {/* Action Buttons */}

      <div className="flex items-center gap-6 text-gray-500 text-sm">

        <button
          onClick={handleLike}
          className={`flex items-center gap-1 ${
            liked ? "text-blue-500" : ""
          }`}
        >
          <FaThumbsUp />

          {likes}
        </button>

        <button className="flex items-center gap-1 hover:text-red-500 transition">

          <FaReply />

          Reply

        </button>

      </div>

    </motion.div>

  );
};

export default ReviewCard;