"use client";
import { RiPhoneFill, RiMailFill } from "react-icons/ri";

import Social from "../social/SocialIcons";

const TopBar = () => {
  return (
    <section
      id="home"
      className="py-4 xl:h-16 xl:py-0 bg-gradient-to-t from-[#ffc221] to-[#ffd76e] flex items-center w-full"
    >
      <div className="container mx-auto w-full">
        {/* phone mail and Social */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="hidden xl:flex items-center gap-8">
            {/* phone */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-white flex items-center justify-center">
                <RiPhoneFill />
              </div>
              <p className="font-medium text-primary">+88 (555) 85896542</p>
            </div>

            {/* mail */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary text-white flex items-center justify-center">
                <RiMailFill />
              </div>
              <p className="font-medium text-primary">adib@gmail.com</p>
            </div>
          </div>
          {/* socials */}
          <Social
            containerStyles="flex items-center gap-8 mx-auto xl:mx-0"
            iconStyles="text-primary"
          ></Social>
        </div>
      </div>
    </section>
  );
};

export default TopBar;
