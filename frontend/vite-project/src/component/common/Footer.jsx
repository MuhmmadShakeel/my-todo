import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-10">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

        {/* Left Side */}
        <div className="text-gray-600 text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} MyApp. All rights reserved.
        </div>

        {/* Right Side Links */}
        <div className="flex space-x-6">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Home
          </Link>
          <Link
            to="/login"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Signup
          </Link>
          <Link
            to="/about"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
