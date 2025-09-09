import React from "react";
import { Link } from "react-router-dom";
import { FaTimes, FaChevronDown } from "react-icons/fa";
import { RiSearch2Line } from "react-icons/ri";
import { courseCategory } from "../../utils/courseCategory";

const MobileSidebar = ({
  isOpen,
  setIsOpen,
  isCategoryDropdownOpen,
  setIsCategoryDropdownOpen,
}) => {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/10 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-[80%] md:w-[350px] bg-gray-900 shadow-lg z-50 p-5 transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center">
          <Link to="/">
            <h1 className="font-bold text-xl text-white">
              SKILL <span className="text-purple-500">MINE</span>
            </h1>
          </Link>
          <button onClick={() => setIsOpen(false)}>
            <FaTimes size={24} color="#fff" />
          </button>
        </div>

        <nav className="mt-10 flex flex-col gap-4 text-white">
          {/* Search */}
          <form className="relative">
            <input
              type="text"
              placeholder="Search for courses..."
              className="border border-gray-300 text-white w-full p-4 pr-10 rounded-[8px] bg-transparent"
            />
            <button className="absolute right-0 top-0 h-full bg-purple-500 px-5 rounded-tr-[8px] rounded-br-[8px]">
              <RiSearch2Line size={24} color="#fff" />
            </button>
          </form>

          {/* Category Dropdown */}
          <div className="mt-6 flex flex-col gap-2">
            <button
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className="flex justify-between items-center text-lg font-medium"
            >
              Category
              <FaChevronDown
                className={`transition-transform duration-300 ${
                  isCategoryDropdownOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`overflow-hidden transition-all duration-300 ${
                isCategoryDropdownOpen ? "max-h-[200px]" : "max-h-0"
              }`}
            >
              <ul className="flex flex-col gap-3 pl-4 mt-2 max-h-[150px] overflow-auto scrollbar">
                {courseCategory.map((category, index) => (
                  <li key={index}>
                    <Link
                      to={`/category/${category
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                      className="text-gray-300 hover:text-purple-500"
                    >
                      {category}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <Link to="#" className="text-lg font-medium hover:text-purple-500">
              Become an Instructor
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="absolute bottom-20 w-full flex flex-col gap-2 px-5">
            <Link
              to="#"
              className="w-full bg-purple-600 text-white py-3 rounded-md text-lg text-center"
            >
              Log In
            </Link>
            <Link
              to="#"
              className="w-full bg-purple-600 text-white py-3 rounded-md text-lg text-center"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};

export default MobileSidebar;
