import React, { useState } from "react";
import c1 from "../../assets/course/c1.jpg";
import c2 from "../../assets/course/c2.jpg";
import c3 from "../../assets/course/c3.jpg";
import c4 from "../../assets/course/c4.jpg";
import { Link } from "react-router-dom";
import StarRatings from "react-star-ratings";

const courseDetails = [
  {
    img: c1,
    level: "Pro",
    title: "How to Design Website React Tailwind css",
    price: "$10.8",
    tutorName: "Alex Pandey",
    canceledPrice: "$5.55",
    discount: "10%",
    courseInfo: "Art & Designed",
    rating: 4,
    description:
      "Take This negotiation course today and you will learn to negotiation masterfully",
  },
  {
    img: c2,
    level: "Beginner",
    title: "Introduction to Python for Data Science",
    price: "$12.99",
    tutorName: "Jane Doe",
    discount: "10%",
    canceledPrice: "$7.50",
    courseInfo: "Data Science",
    rating: 5,
    description:
      "Start your journey into data science with Python. Learn the fundamentals of programming and data analysis.",
  },
  {
    img: c3,
    level: "Intermediate",
    title: "Advanced Digital Marketing Strategies",
    price: "$15.00",
    discount: "10%",
    tutorName: "John Smith",
    canceledPrice: "$9.99",
    courseInfo: "Marketing",
    rating: 4,
    description:
      "Elevate your marketing skills with advanced SEO, SEM, and social media advertising techniques.",
  },
  {
    img: c4,
    level: "All Levels",
    title: "The Complete Graphic Design Theory Course",
    price: "$9.50",
    discount: "10%",
    tutorName: "Emily White",
    canceledPrice: "$4.99",
    courseInfo: "Graphic Design",
    rating: 4.5,
    description:
      "Learn the core principles of color theory, typography, and layout for stunning visual designs.",
  },
];

const categories = [
  "All Course",
  "Graphic Design",
  "Marketing",
  "Data Science",
  "Art & Designed",
];

const Course = () => {
  const [selectedCourse, setSelectedCategory] = useState("All Course");

  // Filter courses based on selected category
  const filteredCourses =
    selectedCourse === "All Course"
      ? courseDetails
      : courseDetails.filter((course) => course.courseInfo === selectedCourse);

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div className="max-w-[1400px] w-full p-5 md:p-10 flex flex-col items-center justify-center">
        <h1 className="text-3xl text-gray-700 font-semibold text-center">
          Most Popular Course
        </h1>

        <div className="flex w-full items-start md:items-center md:justify-center gap-2 whitespace-nowrap overflow-x-auto mt-7">
          {categories.map((category, index) => (
            <button
              key={index}
              className={`px-4 py-2 rounded-lg cursor-pointer hover:bg-purple-500 hover:text-white ${
                selectedCourse === category
                  ? "bg-purple-600 text-white"
                  : "bg-gray-100"
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* course cards */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7 w-full mt-10">
          {filteredCourses.map((course, index) => (
            <Link
              key={index}
              to="/course-details"
              className="group flex flex-col items-start gap-2 relative border border-gray-200 transition-ease duration-[0.3s] p-[8px] rounded-lg overflow-hidden"
            >
              <div className="overflow-hidden w-full">
                <img
                  src={course.img}
                  alt={course.title}
                  className="w-full h-[180px] rounded-lg object-cover group-hover:scale-110 transition-ease duration-[0.4s] opacity-80"
                />
              </div>
              <span className="flex items-center gap-3 absolute top-5 left-5">
                <p className="bg-purple-600 text-white text-sm px-3 rounded-full">
                  {course.courseInfo}
                </p>
                {course.discount && (
                  <p className="bg-red-500 text-white text-sm px-3 rounded-full">
                    {course.discount}
                  </p>
                )}
              </span>

              <p className="bg-purple-500 text-purple-50 text-sm px-3 rounded-full">
                {course.level}
              </p>

              <div className="mt-3">
                <p className="font-semibold text-md">{course.tutorName}</p>
                <p className="font-medium text-[15px] mt-1">{course.title}</p>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <StarRatings
                  rating={course.rating}
                  starRatedColor="orange"
                  starEmptyColor="gray"
                  starHoverColor="orangered"
                  numberOfStars={5}
                  name="Rating"
                  starDimension="15px"
                  starSpacing="1px"
                />
                <p className="text-[13px] text-gray-700">({course.rating})</p>
              </div>

              <span className="flex gap-2 mt-2">
                <p className="font-semibold text-lg text-purple-900">
                  {course.price}
                </p>
                {course.canceledPrice && (
                  <p className="text-gray-400 text-md line-through">
                    {course.canceledPrice}
                  </p>
                )}
              </span>
            </Link>
          ))}
        </div>

        {/* button */}
        <button className="mt-20 bg-purple-600 hover:bg-purple-700 w-[250px] p-4 rounded-xl text-lg font-semibold text-white border-3 border-purple-300 cursor-pointer transition-ease-in-out duration-[0.3s] ">
          View More Course
        </button>
      </div>
    </div>
  );
};

export default Course;
