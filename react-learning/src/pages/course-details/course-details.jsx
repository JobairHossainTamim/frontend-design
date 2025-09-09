import c1 from "../../assets/course/c1.jpg";
import c2 from "../../assets/course/c2.jpg";
import c3 from "../../assets/course/c3.jpg";
import c4 from "../../assets/course/c4.jpg";
import t1 from "../../assets/testimonial/t1.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  RiArrowDownSLine,
  RiArrowLeftLine,
  RiArrowRightLine,
  RiBookOpenLine,
  RiBox3Fill,
  RiCheckLine,
  RiCustomerService2Fill,
  RiHeart2Fill,
  RiInfinityLine,
  RiMedal2Fill,
  RiPlayCircleLine,
  RiTvFill,
  RiUser3Line,
  RiVideoFill,
} from "react-icons/ri";

// Import the missing icon from the correct package
import { RiDownloadCloudLine } from "react-icons/ri";

// ✅ correct import
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import StarRatings from "react-star-ratings";
import { useState } from "react";
import { FreeMode, Navigation, Pagination } from "swiper/modules";

export const views = [
  {
    img: c1,
    level: "pro",
    title: "How to make Pizza in 30 minutes, recipe in description.",
    price: "$19.88",
    tutorName: "Jobair Tamim",
  },
  {
    img: c2,
    level: "beginner",
    title: "Introduction to React for Beginners",
    price: "$15.00",
    tutorName: "Sara Lee",
  },
  {
    img: c3,
    level: "intermediate",
    title: "Mastering CSS Flexbox and Grid",
    price: "$22.50",
    tutorName: "Michael Chen",
  },
  {
    img: c4,
    level: "advanced",
    title: "Building REST APIs with Node.js",
    price: "$29.99",
    tutorName: "Priya Singh",
  },
  {
    img: c1,
    level: "pro",
    title: "Fullstack Web Development Bootcamp",
    price: "$49.99",
    tutorName: "David Kim",
  },
  {
    img: c2,
    level: "beginner",
    title: "Getting Started with Python Programming",
    price: "$12.99",
    tutorName: "Emily Carter",
  },
];
export const tutor = {
  name: "James Courel",
  level: "Pro",
  avatar: t1,
  courses: 12,
  students: 2000,
  review: 2500,
  rating: 4.5,
};

export const courseDetails = {
  courseTitle: "Learning React and managements",
  courseDescription:
    "This course provides a comprehensive introduction to React, covering its core concepts, state management, component architecture, and best practices. You will learn how to build scalable web applications, manage application state, integrate APIs, and deploy your projects. No prior React experience is required, making it suitable for beginners and those looking to strengthen their frontend development skills.",
  price: "$55", // Added price property
};

export const requirements = [
  "Basic Understanding of HTML, CSS and JavaScript",
  "Access to a computer with internet connection",
  "Familiarity with using a code editor (VS Code, Sublime, etc.)",
  "Willingness to learn and experiment",
  "No prior experience with React required",
  "Ability to follow instructions and ask questions",
  "Interest in building web applications",
  "Patience to debug and solve problems",
  "Basic knowledge of ES6 JavaScript features",
  "Understanding of how web browsers work",
  "Commitment to complete assignments and projects",
];

export const learning = [
  "Build and requirements web application using react js",
  "Understand the fundamentals of React components and props",
  "Manage application state using React hooks",
  "Implement routing with React Router",
  "Consume REST APIs and handle asynchronous data",
  "Style components using CSS Modules and styled-components",
  "Optimize performance with memoization techniques",
  "Handle forms and user input efficiently",
  "Debug and troubleshoot common React issues",
  "Deploy React applications to production",
  "Integrate third-party libraries and tools",
  "Write unit and integration tests for React components",
  "Use context API for global state management",
  "Learn best practices for scalable React projects",
];

// Fixed the courseFeature array with correct icons
export const courseFeature = [
  {
    icon: <RiVideoFill size={20} className="text-gray-700" />,
    text: "22 hours on demand video",
  },
  {
    icon: <RiDownloadCloudLine size={20} className="text-gray-700" />,
    text: "20 downloadable resources",
  },
  {
    icon: <RiTvFill size={20} className="text-gray-700" />,
    text: "Access on mobile and TV",
  },
  {
    icon: <RiInfinityLine size={20} className="text-gray-700" />,
    text: "Full time access",
  },
  {
    icon: <RiMedal2Fill size={20} className="text-gray-700" />,
    text: "Certificate of completion",
  },
  {
    icon: <RiBox3Fill size={20} className="text-gray-700" />,
    text: "Bonus E-book & Study material",
  },
  {
    icon: <RiCustomerService2Fill size={20} className="text-gray-700" />,
    text: "24/7 support",
  },
];

const CourseDetails = () => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isRequirements, setIsRequirements] = useState(false);
  const [showLearning, setShowLearning] = useState(false);

  return (
    <div>
      <div className="relative w-full h-full bg-gray-800 py-5">
        <div className="flex lg:flex-row flex-col gap-10 items-center justify-between max-w-[1400px] mx-auto px-5 lg:px-10">
          <div className="w-full">
            <span className="pb-3 mt-4">
              <h1 className="text-xl sm:text-2xl md:text-3xl max-w-[700px] text-gray-100 font-semibold">
                {courseDetails.courseTitle}
              </h1>
            </span>

            <div className="mt-4">
              <h1 className="font-semibold text-lg md:text-2xl text-gray-200">
                About this course:
              </h1>
              <p className="text-gray-200 leading-relaxed max-w-[600px]">
                {courseDetails.courseDescription}
              </p>
            </div>

            <div className="flex gap-1 mt-5">
              <h1 className="font-medium text-xl text-gray-200">Level:</h1>
              <span className="text-gray-200 text-lg font-medium">Medium</span>
            </div>

            <div className="flex gap-1">
              <h1 className="font-medium text-xl text-gray-200"> Price:</h1>
              <span className="text-purple-400 text-md font-semibold mt-1">
                {courseDetails.price}
              </span>
            </div>

            <div className="flex items-center mt-2 gap-1">
              <StarRatings
                rating={tutor.rating}
                starRatedColor="gold"
                numberOfStars={5}
                starDimension="15px"
                starSpacing="2px"
              />
              <span className="text-xs text-yellow-500 font-semibold">
                ({tutor.rating})
              </span>
            </div>

            <button className="md:mt-5 w-[120px] bg-purple-500 text-white py-2 rounded-md hover:bg-purple-700 transition cursor-pointer">
              Add To Cart
            </button>
          </div>

          {isVideoPlaying ? (
            <iframe
              className="w-full h-[500px] rounded-sm"
              src="https://www.youtube.com/embed/qR05wWeQ2OI?autoplay=1&mute=1"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="flex items-center justify-center relative w-full h-[500px]">
              <img
                src={c1}
                alt="Course preview"
                className="absolute z-20 w-full h-full object-cover rounded-sm"
              />
              <div className="absolute z-30 bg-[#000000a2] w-full h-full rounded-sm"></div>
              <button
                onClick={() => setIsVideoPlaying(true)}
                className="absolute z-30 flex justify-center items-center bg-black bg-opacity-40 rounded-full p-1 hover:bg-opacity-50 transition cursor-pointer"
              >
                <RiPlayCircleLine color="#fff" size={50} />
              </button>
              <p className="absolute z-30 text-white bottom-4 font-semibold">
                Preview this course
              </p>
            </div>
          )}
        </div>
      </div>

      <main className="flex flex-col relative max-w-[1400px] mx-auto px-5 lg:px-10">
        <div className="flex lg:flex-row flex-col-reverse relative py-10 gap-3">
          <div className="flex flex-col lg:flex-row w-full gap-5">
            <div className="lg:w-[70%] space-y-4">
              <div className="border border-gray-200 p-5 rounded-md">
                <h3 className="font-semibold text-xl md:text-2xl text-gray-800 mb-4">
                  Course Requirements
                </h3>
                <ul className="list-none space-y-3">
                  {(isRequirements
                    ? requirements
                    : requirements.slice(0, 7)
                  ).map((req, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                      <RiCheckLine size={20} className="mr-2 text-green-500" />
                      {req}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => setIsRequirements(!isRequirements)}
                  className="flex items-center text-purple-700 font-medium mt-3 hover:underline"
                >
                  {isRequirements ? "Show Less" : "Show More"}
                  <RiArrowDownSLine
                    className={`ml-1 transition-transform duration-300 ${
                      isRequirements ? "rotate-180" : "rotate-0"
                    }`}
                    size={18}
                  />
                </button>
              </div>

              <div className="border border-gray-200 p-5 rounded-md">
                <h3 className="font-semibold text-xl md:text-2xl text-gray-800 mb-4">
                  What you'll learn
                </h3>
                <ul className="list-none space-y-3">
                  {(showLearning ? learning : learning.slice(0, 7)).map(
                    (item, index) => (
                      <li
                        key={index}
                        className="flex items-center text-gray-700"
                      >
                        <RiCheckLine
                          size={20}
                          className="mr-2 text-green-500"
                        />
                        {item}
                      </li>
                    )
                  )}
                </ul>

                <button
                  onClick={() => setShowLearning(!showLearning)}
                  className="flex items-center text-purple-700 font-medium mt-3 hover:underline"
                >
                  {showLearning ? "Show Less" : "Show More"}
                  <RiArrowDownSLine
                    className={`ml-1 transition-transform duration-300 ${
                      showLearning ? "rotate-180" : "rotate-0"
                    }`}
                    size={18}
                  />
                </button>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-3 border border-gray-200 w-full h-fit rounded-lg">
                <img
                  className="w-full md:w-48 h-48 rounded-md object-cover"
                  src={tutor.avatar}
                  alt={tutor.name}
                />

                <div>
                  <h3 className="text-xl text-gray-800 font-semibold">
                    {tutor.name}
                  </h3>
                  <p className="text-gray-600">{tutor.level} instructor</p>

                  <div className="mt-3 md:items-center items-start justify-start  flex md:flex-row flex-col gap-5">
                    <div className="flex items-center gap-2 text-gray-700">
                      <RiBookOpenLine size={20} className="text-purple-500" />
                      <span className="font-semibold">{tutor.courses}</span>
                      Courses
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <RiUser3Line size={20} className="text-purple-500" />
                      <span className="font-semibold">
                        {tutor.students.toLocaleString()}
                      </span>
                      Students
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <RiBookOpenLine size={20} className="text-purple-500" />
                      <span className="font-semibold">
                        {tutor.review.toLocaleString()}
                      </span>
                      Reviews
                    </div>
                  </div>

                  <p className="text-[15px] text-gray-700 mt-3 max-w-[500px]">
                    {tutor.name} has over 10 years of experience in the
                    industry, teaching thousands of students worldwide.
                  </p>

                  <div className="flex items-center mt-2">
                    <StarRatings
                      rating={tutor.rating}
                      starRatedColor="gold"
                      numberOfStars={5}
                      starDimension="15px"
                      starSpacing="2px"
                    />
                    <span className="ml-2 text-xs text-gray-700 font-semibold">
                      ({tutor.rating})
                    </span>
                  </div>
                </div>
              </div>

              <div className="relative flex flex-col items-center justify-center gap-0 w-full mt-10 py-10">
                <h2 className="text-xl md:text-2xl font-bold mb-3 text-gray-800 text-start w-full">
                  You also viewed
                </h2>

                <Swiper
                  spaceBetween={20}
                  freeMode={false}
                  navigation={{
                    enabled: true,
                    nextEl: ".next-btn",
                    prevEl: ".prev-btn",
                  }}
                  loop={true}
                  autoplay={{
                    enabled: true,
                    delay: 2000, // Increased delay for better UX
                    disableOnInteraction: false,
                  }}
                  modules={[FreeMode, Pagination, Navigation]}
                  className="w-full p-5"
                  breakpoints={{
                    340: { slidesPerView: 1 },
                    540: { slidesPerView: 1 },
                    1020: { slidesPerView: 2 },
                    1280: { slidesPerView: 3 },
                  }}
                >
                  {views.map((view, index) => (
                    <SwiperSlide
                      key={index}
                      className="flex mb-6 h-120 space-y-8"
                    >
                      <div className="bg-white border border-gray-100 rounded-md p-4 h-[380px]">
                        <img
                          src={view.img}
                          alt={view.title}
                          className="w-full h-32 object-cover rounded-md"
                        />
                        <h3 className="text-md font-medium mt-3 line-clamp-2 max-w-[600px]">
                          {view.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-3">
                          {view.tutorName}
                        </p>
                        <p className="text-md font-medium mt-1">{view.price}</p>
                        <button className="h-10 mt-10 w-full bg-purple-500 text-white rounded-md hover:bg-purple-700 transition cursor-pointer">
                          Add To cart
                        </button>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
                <div className="flex gap-10 mt-4">
                  <button className="prev-btn cursor-pointer bg-purple-500 rounded-full p-2">
                    <RiArrowLeftLine color="white" size={29} />
                  </button>
                  <button className="next-btn cursor-pointer bg-purple-500 rounded-full p-2">
                    <RiArrowRightLine color="white" size={29} />
                  </button>
                </div>
              </div>
            </div>

            <div className="block lg:sticky z-40 top-28 lg:w-[30%] h-fit bg-white shadow-lg border border-gray-200 p-5 md:px-8 py-6 rounded-md">
              <div className="flex items-center gap-2">
                <p className="font-bold text-2xl text-purple-500">
                  {courseDetails.price}
                </p>
                <p className="text-md text-gray-400 line-through">$255</p>
              </div>

              <div className="flex flex-col items-start gap-2 mt-3">
                <div className="flex gap-2 w-full">
                  <button className="w-full bg-purple-500 hover:bg-purple-600 transition duration-300 text-white font-semibold p-2 rounded">
                    Buy Now
                  </button>
                  <button className="w-fit bg-purple-500 hover:bg-purple-600 transition duration-300 text-white font-semibold p-2 py-3 px-3 rounded">
                    <RiHeart2Fill color="white" size={20} />
                  </button>
                </div>
                <button className="w-full border-2 border-purple-500 text-purple-500 hover:bg-purple-600 hover:text-white font-semibold p-2 rounded-md cursor-pointer transition duration-300">
                  Add to cart
                </button>
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-4 mt-5">
                This Course Includes:
              </h3>
              <ul className="space-y-3">
                {courseFeature.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <span className="mr-3">{feature.icon}</span>
                    {feature.text}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center space-x-5 text-purple-700 font-medium">
                <button className="hover:underline whitespace-nowrap cursor-pointer">
                  Share
                </button>
                <button className="hover:underline whitespace-nowrap cursor-pointer">
                  Gift This Course
                </button>
                <button className="hover:underline whitespace-nowrap cursor-pointer">
                  Apply Coupon
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CourseDetails;
