import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import img11 from "../../../assets/img/testimonials/avatar.jpg";
import SliderBtn from "./SliderBtn";

const Slider = () => {
  return (
    <Swiper className="bg-white shadow-custom w-[630px] h-[200px]">
      <SwiperSlide>
        <div className="px-12 md:pl-60 flex items-center gap-9 h-full">
          <div className="relative xl:flex w-[90px] h-[90px]">
            <Image
              src={img11}
              alt="Testimonial Image"
              fill
              quality={100}
              className="object-cover "
            />
          </div>

          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Extended Expectation .On time Delivery budget and top quality
              work. High recommend{" "}
            </p>
            <p className="font-primary font-semibold text-primary">Jane Doe</p>
          </div>
        </div>
      </SwiperSlide>
      {/* 2 */}
      <SwiperSlide>
        <div className="px-12 md:pl-60 flex items-center gap-9 h-full">
          <div className="relative xl:flex w-[90px] h-[90px]">
            <Image
              src={img11}
              alt="Testimonial Image"
              fill
              quality={100}
              className="object-cover "
            />
          </div>

          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Extended Expectation .On time Delivery budget and top quality
              work. High recommend{" "}
            </p>
            <p className="font-primary font-semibold text-primary">
              Ms. Jane Doe
            </p>
          </div>
        </div>
      </SwiperSlide>
      {/* 3 */}
      <SwiperSlide>
        <div className="px-12 md:pl-60 flex items-center gap-9 h-full">
          <div className="relative xl:flex w-[90px] h-[90px]">
            <Image
              src={img11}
              alt="Testimonial Image"
              fill
              quality={100}
              className="object-cover "
            />
          </div>

          <div className="flex-1 xl:max-w-[340px] flex flex-col gap-2">
            <p>
              Extended Expectation .On time Delivery budget and top quality
              work. High recommend{" "}
            </p>
            <p className="font-primary font-semibold text-primary">
              Daniyel Park
            </p>
          </div>
        </div>
      </SwiperSlide>
      {/* Slider Btn */}
      <SliderBtn />
    </Swiper>
  );
};

export default Slider;
