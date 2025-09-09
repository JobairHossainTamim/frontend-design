import React from "react";
import heroBg from "../../assets/univercity.jpg";
import DesktopSearchBar from "../../components/Navbar/DesktopSearchBar";
import { RiSearch2Line } from "react-icons/ri";
import { requirements } from "../../utils/courseCategory";

const Home = () => {
  return (
    <main>
      <div className="flex flex-col items-center justify-center relative min-h-[600px] sm:h-[100vh]">
        <img
          className="absolute w-full h-full z-10 object-cover"
          src={heroBg}
        ></img>
        <div className="absolute z-10 w-full h-full bg-[#00000093]"></div>
        <div className="flex lg:flex-row flex-col items-center justify-center lg:justify-start gap-10 relative w-full h-full max-w-[1400px] p-3 sm:p-5 md:p-10">
          <div className="flex flex-col items-start text-start space-y-4 z-30">
            <p className="poppins lg:text-2xl text-xl font-semibold text-blue-50">
              Join us in our journey to transform education
            </p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl text-white font-bold max-w-full lg:max-w-[800px] text-balance leading-[50px] md:leading-[80px]">
              <span className="text-[#b958f5]">7200</span>Course Taught By {""}
              <span className="text-[#b958f5]">720</span> Top Instructors and{" "}
              {""}
              Institution
            </h1>
            <p className="md:text-2xl text-xl text-gray-50">
              Evaluate your educational Institution to new heights
            </p>
            <form action={""} className="flex lg:w-fit w-full relative mt-5">
              <input
                type="text"
                className="bg-white border border-gray-300 outline-none w-full lg:min-w-[600px] pr-19 pl-4 py-4 rounded-[8px] placeholder:text-sm lg:placeholder:text-lg "
              />
              <button className="absolute right-0 h-full bg-purple-600 px-5 rounded-br-[8px] rounded-tr-[8px] transition-ease-in-out duration-0.3s cursor-pointer ">
                <RiSearch2Line color="white" size={25} />
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="flex items-start justify-start w-full h-full bg-purple-600 p-10">
        <span className="grid sm:grid-col-2 md:grid-col-2 lg:grid-cols-4 justify-start gap-10 md:gap-20 max-w-[1400px] mx-auto w-full">
          {requirements.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              <img
                src={item.img}
                className="w-[60px] brightness-0 invert"
                alt=""
              />
              <p className="text-white">{item.title}</p>
            </div>
          ))}
        </span>
      </div>
    </main>
  );
};

export default Home;
