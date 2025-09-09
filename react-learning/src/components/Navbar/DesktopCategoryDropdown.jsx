import React from "react";
import { Link } from "react-router-dom";
import { RiMenu3Line } from "react-icons/ri";
import { courseCategory } from "../../utils/courseCategory";

const DesktopCategoryDropdown = ({ isCategoryOpen, setIsCategoryOpen }) => {
  return (
    <div
      className="relative hidden lg:block"
      onMouseEnter={() => setIsCategoryOpen(true)}
      onMouseLeave={() => setIsCategoryOpen(false)}
    >
      <button className="flex items-center gap-2 text-base font-medium text-gray-800 hover:text-purple-500 transition-colors">
        <RiMenu3Line size={24} />
        Category
      </button>

      <div
        className={`absolute z-20 left-0 w-[250px] mt-3 bg-white shadow-lg rounded-md p-3 transition-all duration-300 ease-in-out ${
          isCategoryOpen
            ? "opacity-100 translate-y-0 visible"
            : "opacity-0 -translate-y-5 invisible"
        }`}
      >
        <ul className="flex flex-col gap-3 pl-4 mt-2 max-h-[300px] overflow-auto scrollbar">
          {courseCategory.map((category, index) => (
            <li key={index}>
              <Link
                to={`/category/${category.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-700 hover:text-purple-500"
              >
                {category}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DesktopCategoryDropdown;
