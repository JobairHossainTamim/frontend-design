import React from "react";
import { RiCheckLine } from "react-icons/ri";
import img1 from "../../assets/tech/q.jpg";
import img2 from "../../assets/tech/q2.jpg";

const Instruction = () => {
  return (
    <div>
      {/* Hero Section */}
      <div className="flex md:flex-row flex-col-reverse h-[100vh] mt-20 overflow-hidden bg-gradient-to-r from-purple-100 via-white to-purple-50">
        <div className="flex md:w-[50%] relative items-center md:justify-end p-5 md:mx-auto z-0">
          <div className="md:p-10">
            <h1 className="text-3xl md:text-5xl font-bold text-purple-700 mb-4">
              Become an Instructor
            </h1>
            <p className="text-[16px] md:text-lg text-gray-700 mt-2 max-w-[600px]">
              Share your expertise, inspire learners, and earn while making a
              difference. Join our vibrant community of educators and unlock new
              opportunities to teach, grow, and connect globally.
            </p>

            <ul className="space-y-4 mt-6 text-[16px] md:text-lg">
              <li className="flex items-center gap-2">
                <RiCheckLine
                  color="white"
                  size={20}
                  className="bg-purple-500 rounded-full shadow-md"
                />
                <span className="font-medium">
                  Earn up to 70% per course sale
                </span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckLine
                  color="white"
                  size={20}
                  className="bg-purple-500 rounded-full shadow-md"
                />
                <span className="font-medium">Teach on your own schedule</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckLine
                  color="white"
                  size={20}
                  className="bg-purple-500 rounded-full shadow-md"
                />
                <span className="font-medium">Reach a global audience</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckLine
                  color="white"
                  size={20}
                  className="bg-purple-500 rounded-full shadow-md"
                />
                <span className="font-medium">24/7 instructor support</span>
              </li>
              <li className="flex items-center gap-2">
                <RiCheckLine
                  color="white"
                  size={20}
                  className="bg-purple-500 rounded-full shadow-md"
                />
                <span className="font-medium">
                  Advanced analytics & insights
                </span>
              </li>
            </ul>

            <button className="flex items-center bg-gradient-to-r from-purple-500 to-pink-500 text-white text-lg font-semibold px-8 py-4 rounded-lg shadow-lg cursor-pointer mt-10 hover:scale-105 transition-transform">
              Start Teaching Today
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <img
          src={img1}
          alt="Instructor"
          className="md:w-[50%] md:h-full h-[200px] object-cover shadow-xl"
        />
      </div>

      {/* Second Section */}
      <div className="flex md:flex-row flex-col items-center justify-center px-0 h-[100vh] md:mt-0 mt-20 bg-gradient-to-l from-purple-50 via-white to-purple-100">
        <img
          src={img2}
          className="md:w-[50%] w-[100%] md:h-full h-[200px] object-cover  shadow-xl"
          alt="Education"
        />
        <div className="md:p-10 p-5 w-full">
          <h1 className="font-bold text-2xl lg:text-4xl text-purple-700 mb-4">
            Transform Access to Education
          </h1>
          <p className="text-[16px] md:text-lg text-gray-700 mt-2 max-w-[600px]">
            Stay updated with the latest teaching trends and platform news.{" "}
            <span className="font-semibold text-purple-600">
              Sign up for our newsletter
            </span>{" "}
            and be the first to know about new features, tips, and
            opportunities!
          </p>
          <form className="mt-6 flex flex-col md:flex-row gap-3 max-w-md">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-400 flex-1"
            />
            <button className="bg-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-600 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Instruction;
