import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";

const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFAQ, setActiveFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Redirect authenticated users to their appropriate dashboard
  useEffect(() => {
    if (user) {
      const userRole = localStorage.getItem("userRole");
      if (userRole === "admin") {
        navigate("/admin/dashboard");
      } else {
        navigate("/user/dashboard");
      }
    }
  }, [user, navigate]);

  // If user is authenticated, don't render the landing page (will redirect)
  if (user) {
    return null;
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-200 to-white text-gray-900 flex items-center justify-center">
      <div className="max-w-4xl mx-auto px-6">
        {/* Welcome Header */}
        <div className="text-center mb-12">
          <motion.h1
            className="text-6xl font-extrabold leading-tight bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text mb-4"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Welcome to TaskFlow
          </motion.h1>
          <p className="text-xl text-gray-600">
            Please login or register to access your dashboard
          </p>
        </div>

        {/* Login/Register Dashboard Panel */}
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Choose Your Role</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {["user", "admin"].map((role) => (
              <motion.div
                key={role}
                className="relative bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl border-2 border-gray-200 hover:border-indigo-300 transition-all duration-300"
                whileHover={{ scale: 1.02 }}
              >
                <h3 className="text-2xl font-semibold capitalize text-gray-800 mb-3">
                  {role === "user" ? "Team Member" : "Administrator"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {role === "user"
                    ? "Create tasks, track progress, and collaborate with your team."
                    : "Manage users, verify tasks, and oversee team operations."}
                </p>
                <div className="space-y-3">
                  <button
                    onClick={() => navigate("/signup", { state: { role } })}
                    className="w-full py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg hover:opacity-90 transition-all duration-200"
                  >
                    Sign Up as {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                  <button
                    onClick={() => navigate("/login", { state: { role } })}
                    className="w-full py-3 border-2 border-gray-300 text-gray-800 font-semibold rounded-lg shadow-md hover:bg-gray-50 hover:border-gray-400 transition-all duration-200"
                  >
                    Log In as {role.charAt(0).toUpperCase() + role.slice(1)}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
