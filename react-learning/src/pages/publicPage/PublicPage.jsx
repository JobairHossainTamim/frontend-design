import React from "react";
import Home from "../Home/Home";
import Category from "../category/Category";
import Course from "../Course/Course";
import Instruction from "../instruction/Instruction";
import Testimonial from "../Testimonial/Testimonial";
import Brand from "../Brand/Brand";
import Footer from "../Footer/Footer";

const PublicPage = () => {
  return (
    <div>
      <Home />
      <Category />
      <Course />
      <Instruction />
      <Testimonial />
      <Brand />
      <Footer />
    </div>
  );
};

export default PublicPage;
