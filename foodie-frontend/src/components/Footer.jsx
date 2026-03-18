import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaGithub,
  FaArrowUp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      alert("Please enter an email");
      return;
    }

    alert("Subscribed successfully!");
    setEmail("");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="bg-gradient-to-r from-red-500 to-red-600 text-white mt-16 relative">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-bold mb-3">🍔 Foodie Finder</h2>
          <p className="text-sm opacity-90">
            Discover the best restaurants near you. Explore cuisines, read
            reviews, and find your next favorite meal.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="font-semibold mb-4 text-lg">Quick Links</h3>

          <div className="flex flex-col gap-2 text-sm">
            <Link className="hover:underline" to="/">Home</Link>
            <Link className="hover:underline" to="/favorites">Favorites</Link>
            <Link className="hover:underline" to="/login">Login</Link>
            <Link className="hover:underline" to="/signup">Signup</Link>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="font-semibold mb-4 text-lg">Contact</h3>

          <div className="flex flex-col gap-3 text-sm">

            <div className="flex items-center gap-2">
              <FaMapMarkerAlt />
              <span>India</span>
            </div>

            <div className="flex items-center gap-2">
              <FaEnvelope />
              <span>support@foodiefinder.com</span>
            </div>

            <div className="flex items-center gap-2">
              <FaPhone />
              <span>+91 98765 43210</span>
            </div>

          </div>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="font-semibold mb-4 text-lg">
            Subscribe to Updates
          </h3>

          <form onSubmit={handleSubscribe} className="flex flex-col gap-3">

            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              className="bg-white text-red-600 font-semibold p-2 rounded hover:bg-gray-200 transition"
            >
              Subscribe
            </button>

          </form>

        </motion.div>

      </div>

      {/* Social Media Section */}
      <div className="border-t border-red-400 py-6 text-center">

        <div className="flex justify-center gap-6 mb-3 text-xl">

          <motion.a
            whileHover={{ scale: 1.3 }}
            href="#"
          >
            <FaFacebook />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.3 }}
            href="#"
          >
            <FaInstagram />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.3 }}
            href="#"
          >
            <FaTwitter />
          </motion.a>

          <motion.a
            whileHover={{ scale: 1.3 }}
            href="#"
          >
            <FaGithub />
          </motion.a>

        </div>

        <p className="text-sm opacity-90">
          © {new Date().getFullYear()} Foodie Finder. All rights reserved.
        </p>

      </div>

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className="absolute right-6 bottom-6 bg-white text-red-600 p-3 rounded-full shadow-lg hover:scale-110 transition"
      >
        <FaArrowUp />
      </button>

    </footer>
  );
};

export default Footer;