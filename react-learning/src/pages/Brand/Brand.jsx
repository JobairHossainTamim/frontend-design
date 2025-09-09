import React from "react";
import p1 from "../../assets/brand/b1.png";
import p2 from "../../assets/brand/b2.png";
import p3 from "../../assets/brand/b6.png";
import p4 from "../../assets/brand/b9.png";
import p5 from "../../assets/brand/b9.png";
import p6 from "../../assets/brand/b10.png";

const partner = [
  { img: p1 },
  { img: p2 },
  { img: p3 },
  { img: p4 },
  { img: p5 },
  { img: p6 },
];
const Brand = () => {
  return (
    <div className="bg-gray-50 mt-20 py-20">
      <div className="relative w-full h-full">
        <h1 className="text-3xl text-gray-700 font-semibold text-center">
          Our Partners
        </h1>

        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-10 max-w-[1400px] mx-auto p-5 md:p-10 whitespace-nowrap">
          {partner.map((partner, index) => (
            <img
              src={partner.img}
              key={index}
              className="w-[90px] md:w-[120px] h-auto object-cover mx-auto"
              alt={`Partner logo ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Brand;
