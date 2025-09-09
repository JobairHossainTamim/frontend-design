"use client";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useState } from "react";
import { RiMenu3Fill } from "react-icons/ri";
import { Link as ScrollLink } from "react-scroll";
import Logo from "./Logo";
import SocialIcons from "@/components/social/SocialIcons";

const NavMobile = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    {
      name: "home",
      path: "home",
    },
    {
      name: "about",
      path: "about",
    },
    {
      name: "services",
      path: "services",
    },
    {
      name: "projects",
      path: "projects",
    },
    {
      name: "contact",
      path: "contact",
    },
  ];
  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger
        className="text-white flex items-center justify-center text-3xl"
        onClick={() => {
          setIsOpen(true);
        }}
      >
        <RiMenu3Fill />
      </SheetTrigger>
      <SheetContent className="bg-primary border-non text-white ">
        <div className="flex flex-col pt-16 pb-8 items-center justify-between h-full">
          <SheetHeader>
            <SheetTitle>
              <Logo />
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigation Menu
            </SheetDescription>
          </SheetHeader>

          {/* menu */}
          <ul className="w-full flex flex-col gap-10 justify-center text-center">
            {links.map((link, index) => {
              return (
                <li
                  key={index}
                  className="text-white uppercase font-primary  font-medium tracking-[1.2px]"
                >
                  <ScrollLink
                    to={link.path}
                    smooth
                    spy
                    duration={500}
                    className="cursor-pointer"
                    activeClass="text-accent"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              );
            })}
          </ul>

          {/* Social */}
          <SocialIcons
            containerStyles="text-white text-xl flex gap-6 mt-5"
            iconStyles="hover:text-accent"
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default NavMobile;
