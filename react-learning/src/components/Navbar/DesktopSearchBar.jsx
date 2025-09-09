import React from "react";
import { RiSearch2Line } from "react-icons/ri";

const DesktopSearchBar = () => {
  return (
    <form className="hidden lg:flex relative">
      <input
        type="text"
        className="border border-gray-300 text-gray-700 outline-none w-full p-4 pr-30 rounded-[8px]"
        placeholder="Search for courses..."
      />
      <button className="absolute right-4 h-full">
        <RiSearch2Line size={24} color="#7d0ed2" />
      </button>
    </form>
  );
};

export default DesktopSearchBar;
