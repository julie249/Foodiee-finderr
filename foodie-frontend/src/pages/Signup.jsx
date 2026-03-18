import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash
} from "react-icons/fa";

const Signup = () => {

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");

  const [showPassword,setShowPassword] = useState(false);
  const [error,setError] = useState("");

  const navigate = useNavigate();

  const getPasswordStrength = () => {

    if(password.length < 4) return "Weak";
    if(password.length < 8) return "Medium";
    return "Strong";

  };

  const handleSignup = () => {

    if(!name || !email || !password){
      setError("Please fill all fields");
      return;
    }

    if(!email.includes("@")){
      setError("Enter a valid email");
      return;
    }

    if(password.length < 4){
      setError("Password must be at least 4 characters");
      return;
    }

    setError("");

    alert("Account created successfully (frontend demo)");

    navigate("/login");

  };

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-red-500 to-red-600 p-6">

      <motion.div
        initial={{opacity:0,y:40}}
        animate={{opacity:1,y:0}}
        transition={{duration:0.6}}
        className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md"
      >

        {/* TITLE */}

        <h2 className="text-3xl font-bold text-center mb-2">
          Create Account
        </h2>

        <p className="text-center text-gray-500 mb-6">
          Join Foodie Finder today 🍔
        </p>

        {/* ERROR */}

        {error && (
          <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        {/* NAME */}

        <div className="flex items-center border rounded-lg px-3 py-2 mb-4">

          <FaUser className="text-gray-400 mr-2"/>

          <input
            type="text"
            placeholder="Full Name"
            className="outline-none w-full"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />

        </div>

        {/* EMAIL */}

        <div className="flex items-center border rounded-lg px-3 py-2 mb-4">

          <FaEnvelope className="text-gray-400 mr-2"/>

          <input
            type="email"
            placeholder="Email"
            className="outline-none w-full"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />

        </div>

        {/* PASSWORD */}

        <div className="flex items-center border rounded-lg px-3 py-2 mb-2">

          <FaLock className="text-gray-400 mr-2"/>

          <input
            type={showPassword ? "text":"password"}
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

        {/* PASSWORD STRENGTH */}

        {password && (

          <p className="text-sm mb-4">

            Password Strength:{" "}

            <span
              className={
                getPasswordStrength() === "Weak"
                  ? "text-red-500"
                  : getPasswordStrength() === "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }
            >

              {getPasswordStrength()}

            </span>

          </p>

        )}

        {/* SIGNUP BUTTON */}

        <motion.button
          whileHover={{scale:1.03}}
          whileTap={{scale:0.97}}
          onClick={handleSignup}
          className="w-full bg-red-500 text-white p-3 rounded-lg font-semibold hover:bg-red-600 transition"
        >

          Signup

        </motion.button>

        {/* DIVIDER */}

        <div className="flex items-center my-6">

          <div className="flex-1 h-px bg-gray-300"></div>

          <span className="px-3 text-gray-400 text-sm">
            OR
          </span>

          <div className="flex-1 h-px bg-gray-300"></div>

        </div>

        {/* SOCIAL SIGNUP */}

        <button className="w-full border p-2 rounded-lg mb-3 hover:bg-gray-50 transition">
          Continue with Google
        </button>

        <button className="w-full border p-2 rounded-lg hover:bg-gray-50 transition">
          Continue with Facebook
        </button>

        {/* LOGIN LINK */}

        <p className="text-center text-sm mt-6">

          Already have an account?{" "}

          <Link
            to="/login"
            className="text-red-500 font-semibold hover:underline"
          >

            Login

          </Link>

        </p>

      </motion.div>

    </div>

  );

};

export default Signup;