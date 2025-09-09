import Image from "next/image";
import React from "react";
import { Link } from "react-scroll";
import imageLink2 from "@/assets/logo.svg";
import {
  RiArrowRightLine,
  RiMailFill,
  RiMap2Fill,
  RiPhoneFill,
} from "react-icons/ri";
import SocialIcons from "../social/SocialIcons";

const Footer = () => {
  return (
    <footer className="mt-16 xl:mt-32 bg-primary">
      <div className="container mx-auto">
        <div className="py-16 xl:py-[100px] flex flex-col xl:flex-row gap-[60] xl:gap-[30px]">
          <div className="flex-1">
            <Link href="/" className="flex mb-6">
              <Image src={imageLink2} width={230} height={48} alt="" />
            </Link>
            <p className="text-border max-w-[270px]">
              lorem Lorem ipsum is a dummy or placeholder text commonly used in
              graphic design, publishing, and web development. Its purpose is to
              permit a page layout to be ...
            </p>
          </div>
          {/* contact */}
          <div className="flex-1 text-border">
            <h4 className="h4 text-white mb-10">Contact</h4>
            <ul>
              <li className="flex items-center gap-4">
                <RiMap2Fill className="text-accent text-xl" />
                <p>1250 Brimstone Ave,Usa</p>
              </li>
              <li className="flex items-center gap-4">
                <RiPhoneFill className="text-accent text-xl" />
                <p>+1 (555) 000-0000</p>
              </li>
              <li className="flex items-center gap-4">
                <RiMailFill className="text-accent text-xl" />
                <p>mo.use.ave@hotmail.com</p>
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div className="flex-1 text-border">
            <h4 className="h4 text-white mb-10">Newsletter</h4>
            <p className="mb-9">
              History, Purpose and Usage. Lorem ipsum, or lipsum as it is
              sometimes known, is dummy text used in laying out print, graphic
              or web designs.
            </p>
            <div className="relative max-w-[370px]">
              <input
                type="text"
                placeholder="Enter Your Email"
                className="bg-[#222427] h-16 w-full pl-7 rounded-none outline-none flex items-center "
              />
              <button className="bg-accent w-12 h-12 absolute right-2 top-2 bottom-2 text-primary text-xl flex items-center justify-center">
                <RiArrowRightLine />
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* copyright */}
      <div className="container mx-auto xl:px-0 py-12 border-t border-border/10 flex flex-col gap-6 xl:flex-row items-center justify-between">
        <p className="text-border">
          copyright &copy; {``} UrbunBuilding .All right reverse.
        </p>
        <SocialIcons
          containerStyles={"flex gap-6 text-white"}
          iconStyles={"hover:text-accent transition-all"}
        />
      </div>
    </footer>
  );
};

export default Footer;
