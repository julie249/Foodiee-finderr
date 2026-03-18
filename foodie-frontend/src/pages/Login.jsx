import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = () => {

    if (!email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    setError("");

    alert("Login successful (frontend demo)");

    navigate("/");
  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-500 to-red-600 p-6">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        {/* Title */}

        <h2 className="text-3xl font-bold text-center mb-2">

          Welcome Back 👋

        </h2>

        <p className="text-center text-gray-500 mb-6">

          Login to discover amazing restaurants

        </p>

        {/* Error Message */}

        {error && (

          <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">

            {error}

          </div>

        )}

        {/* Email */}

        <div className="flex items-center border rounded-lg px-3 py-2 mb-4">

          <FaEnvelope className="text-gray-400 mr-2" />

          <input
            type="email"
            placeholder="Email address"
            className="outline-none w-full"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

        </div>

        {/* Password */}

        <div className="flex items-center border rounded-lg px-3 py-2 mb-4">

          <FaLock className="text-gray-400 mr-2" />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            className="outline-none w-full"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />

          <button
            onClick={()=>setShowPassword(!showPassword)}
            className="text-gray-400"
          >

            {showPassword ? <FaEyeSlash/> : <FaEye/>}

          </button>

        </div>

        {/* Login Button */}

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={handleLogin}
          className="w-full bg-red-500 text-white p-3 rounded-lg font-semibold hover:bg-red-600 transition"
        >

          Login

        </motion.button>

        {/* Forgot Password */}

        <div className="text-right mt-3">

          <button className="text-sm text-red-500 hover:underline">

            Forgot password?

          </button>

        </div>

        {/* Divider */}

        <div className="flex items-center my-6">

          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="px-3 text-gray-400 text-sm">

            OR

          </span>

          <div className="flex-1 h-px bg-gray-300"></div>

        </div>

        {/* Social Login Buttons */}

        <button className="w-full border p-2 rounded-lg mb-3 hover:bg-gray-50 transition">

          Continue with Google

        </button>

        <button className="w-full border p-2 rounded-lg hover:bg-gray-50 transition">

          Continue with Facebook

        </button>

        {/* Signup Redirect */}

        <p className="text-center text-sm mt-6">

          Don't have an account?{" "}

          <Link
            to="/signup"
            className="text-red-500 font-semibold hover:underline"
          >

            Sign up

          </Link>

        </p>

      </motion.div>

    </div>

  );
};

export default Login;