import React from "react";
import Button from "../ui/Button";
import Image from "next/image";
import img11 from "../../assets/img/testimonials/img.jpg";
import PreTitle from "./(about)/PreTitle";
import Slider from "./(testimonial)/Slider";
import img12 from "../../assets/img/testimonials/quote.svg";

const Testimonial = () => {
  return (
    <section className="pt-16 xl:pt-32">
      <div className="container mx-auto">
        <div className="flex flex-col xl:flex-row relative">
          {/* text */}
          <div className="flex-1">
            <PreTitle text={"Testimonials"}></PreTitle>
            <h2 className="h2 mb-6">Build on trust ,Proven By Result</h2>
            <p className="mb-10 max-w-[420px]">
              From home to commercial spaces, our client share their experience
              of work with us . see how we have helped them bring their dreams
              to live with expert crafting.
            </p>
            <Button text={"Work with us"}></Button>
          </div>
          {/* image slide */}
          <div className="flex-1 flex flex-col xl:flex-row xl:justify-end">
            <div className="relative hidden xl:flex xl:w-[570px] xl:h-[580px]">
              <Image
                src={img11}
                fill
                className="object-cover"
                alt=""
                quality={100}
              ></Image>
            </div>
            <div className="xl:absolute xl:bottom-0 xl:right-[160px] relative max-w-max ">
              <Image
                src={img12}
                width={54}
                height={36}
                alt="ff"
                className="absolute z-20 -top-4 left-[60px]"
              />
              {/* <Slider /> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
