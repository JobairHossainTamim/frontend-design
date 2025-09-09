import React from "react";
import { Link } from "react-router-dom";

const DesktopAuthLinks = () => {
  return (
    <span className="hidden lg:flex items-center gap-8 border-l border-gray-300 pl-5 ml-5">
      <Link to="#" className="text-lg font-medium hover:text-purple-500">
        Log In
      </Link>
      <Link
        to="#"
        className="text-lg font-medium bg-purple-600 text-white px-6 py-2 rounded-md hover:text-black"
      >
        Sign Up
      </Link>
    </span>
  );
};

export default DesktopAuthLinks;
