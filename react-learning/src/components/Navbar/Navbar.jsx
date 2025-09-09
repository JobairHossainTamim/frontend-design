// Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { RiSearch2Line, RiShoppingCartLine, RiMenu3Line } from "react-icons/ri";
import { courseCategory } from "../../utils/courseCategory";
import DesktopCategoryDropdown from "./DesktopCategoryDropdown";
import DesktopSearchBar from "./DesktopSearchBar";
import DesktopAuthLinks from "./DesktopAuthLinks";
import MobileSidebar from "./MobileSidebar";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);

  return (
    <div className="flex items-center sticky top-0 z-[100] bg-white shadow-md w-full">
      <nav className="flex items-center w-full max-w-[1400px] justify-between px-5 md:px-10 py-4 gap-1">
        {/* Logo */}
        <span className="flex items-center lg:border-r border-gray-300 min-h-[30px] pr-7">
          <Link to="/">
            <h1 className="font-bold text-xl">
              SKILL <span className="text-purple-500">MINE</span>
            </h1>
          </Link>
        </span>

        {/* Desktop Category Dropdown */}
        <DesktopCategoryDropdown
          isCategoryOpen={isCategoryOpen}
          setIsCategoryOpen={setIsCategoryOpen}
        />

        {/* Desktop Search Bar */}
        <DesktopSearchBar />

        {/* Become Instructor Link */}
        <Link
          className="hidden lg:block whitespace-nowrap hover:text-purple-500 transition-colors"
          to="#"
        >
          Become An Instructor
        </Link>

        {/* Cart + Hamburger + Auth */}
        <div className="flex items-center gap-2 min-h-[40px]">
          <Link to="/cart" className="relative p-2">
            <RiShoppingCartLine size={24} color="#7d0ed2" />
            <span className="absolute top-[-5px] right-[-3px] bg-purple-600 text-white text-sm font-medium p-1 rounded-full h-[20px]">
              10
            </span>
          </Link>

          <button className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
            <RiMenu3Line size={24} color="#000" />
          </button>

          <DesktopAuthLinks />
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <MobileSidebar
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
        isCategoryDropdownOpen={isCategoryDropdownOpen}
        setIsCategoryDropdownOpen={setIsCategoryDropdownOpen}
      />
    </div>
  );
};

export default Navbar;
