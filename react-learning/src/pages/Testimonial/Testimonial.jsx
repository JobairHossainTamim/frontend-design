import React from "react";
import t1 from "../../assets/testimonial/t1.jpg";
import t2 from "../../assets/testimonial/t2.jpg";
import t3 from "../../assets/testimonial/t3.jpg";
import t4 from "../../assets/testimonial/t1.jpg";
import { Swiper, SwiperSlide } from "swiper/react"; // ✅ correct import

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/navigation";

import { FreeMode, Pagination, Navigation, Autoplay } from "swiper/modules"; // ✅ include autoplay

import StarRatings from "react-star-ratings";
import { RiArrowLeftLine, RiArrowRightLine } from "react-icons/ri";

const Testimonial = () => {
  const reviews = [
    {
      review: "Skill Mine incredible ",
      img: t1,
      work: "Web Development",
      name: "Kartick Rathode",
      rating: 3.5,
    },
    {
      review: "Amazing platform for learning new skills.",
      img: t2,
      work: "UI/UX Designer",
      name: "Priya Sharma",
      rating: 4.5,
    },
    {
      review: "Great resources and helpful instructors.",
      img: t3,
      work: "Data Analyst",
      name: "Rahul Verma",
      rating: 4,
    },
    {
      review: "Easy to use and very informative courses.",
      img: t4,
      work: "Frontend Developer",
      name: "Sneha Patel",
      rating: 5,
    },
    {
      review: "Highly recommend for anyone looking to upskill.",
      img: t2,
      work: "Backend Developer",
      name: "Amit Singh",
      rating: 4.2,
    },
  ];

  return (
    <div className="mt-10 md:mt-20">
      <div className="relative flex flex-col items-center justify-center w-full max-w-[1400px] mx-auto p-5 md:p-10">
        <header className="text-center mb-8">
          <h1 className="text-3xl text-gray-700 font-semibold">Testimonial</h1>
          <p className="text-gray-800 max-w-[600px] mt-2">
            This is the ultimate platform for e-learning and online courses.
          </p>
        </header>

        <Swiper
          spaceBetween={20}
          autoplay={{ enable: true, delay: 2000, disableOnInteraction: false }}
          loop={true}
          freeMode={false}
          navigation={{
            enabled: true,
            nextEl: ".next-btn",
            prevEl: ".prev-btn",
          }}
          modules={[FreeMode, Pagination, Navigation, Autoplay]} // ✅
          className="w-full p-5"
          breakpoints={{
            540: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index} className="flex mb-6">
              <div className="flex h-[480px] flex-col items-center justify-center text-center gap-3 w-full border border-gray-200 p-5 md:p-10 rounded-lg">
                <div className=" border-4 border-purple-100 rounded-full p-1">
                  <img
                    src={review.img}
                    alt={review.review}
                    className="w-[160px] h-[160px] rounded-full object-cover"
                  />
                </div>
                <div className="mt-2">
                  <p className="text-xl font-semibold">{review.name}</p>
                  <p className="text-md text-gray-700">{review.work}</p>
                  <StarRatings
                    rating={review.rating}
                    starRatedColor="orange"
                    starEmptyColor="gray"
                    starHoverColor="orange"
                    name="rating"
                    starDimension="20px"
                    numberOfStars={5}
                  />
                </div>
                <span className="flex flex-col items-center justify-center">
                  <p className="text-gray-700 mt-2">{review.review}</p>
                </span>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* button */}
        <div className="flex gap-10 mb-6">
          <button className="prev-btn cursor-pointer bg-purple-500 rounded-full p-2">
            <RiArrowLeftLine color="white" size={20} />
          </button>
          <button className="next-btn cursor-pointer bg-purple-500 rounded-full p-2">
            <RiArrowRightLine color="white" size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Testimonial;
