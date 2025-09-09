"use client";
import Stats from "@/components/(public)/(about)/Stats";
import About from "@/components/(public)/About";
import Contact from "@/components/(public)/Contact";
import Faq from "@/components/(public)/Faq";
import Footer from "@/components/(public)/Footer";
import Header from "@/components/(public)/Header";
import Hero from "@/components/(public)/Hero";
import Services from "@/components/(public)/Services";
import Testimonial from "@/components/(public)/Testimonial";
import TopBar from "@/components/(public)/TopHeader";
import Work from "@/components/(public)/Work";
import { useEffect, useState } from "react";

export default function Home() {
  const [headerActive, setHeaderActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHeaderActive(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div>
      <TopBar />
      <div className="relative z-10">
        <Header />
      </div>

      <div
        className={`w-full transition-transform duration-500 fixed top-0 left-0 z-50 ${
          headerActive ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Header />
      </div>
      <Hero />
      <About />
      <Stats />
      <Services />
      <Work />
      <Testimonial />
      <Faq />
      <Contact />
      <Footer />
    </div>
  );
}
