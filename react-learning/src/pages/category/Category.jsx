import React from "react";
import { categories } from "../../utils/courseCategory";
import { Link } from "react-router-dom";

const Category = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-10 mt-24">
      <div className="max-w-[1400px] w-full p-5 md:p-10">
        <h1 className="text-3xl text-gray-700 font-semibold text-center font-poppins">
          Top Categories
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center gap-7 w-full my-8">
          {categories.map((item, index) => (
            <Link
              to="/course-details"
              key={index}
              className="group flex md:flex-col items-center w-full gap-4 cursor-pointer hover:bg-purple-500 hover:text-white transition-all duration-300 md:px-10 px-4 py-4 rounded-lg border border-gray-200 md:py-4"
            >
              <img
                src={item.img}
                alt=""
                className="w-[50px] group-hover:brightness-0 group-hover:invert"
              />
              <p className="text-center">{item.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Category;
