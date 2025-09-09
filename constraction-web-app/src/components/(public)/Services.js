"use client";

import {
  PiWallFill,
  PiPaintRollerFill,
  PiWrenchFill,
  PiUserGearFill,
} from "react-icons/pi";

import thum1 from "../../assets/img/services/thumb-1.jpg";
import thum2 from "../../assets/img/services/thumb-2.jpg";
import thum3 from "../../assets/img/services/thumb-3.jpg";
import thum4 from "../../assets/img/services/thumb-4.jpg";
import thum5 from "../../assets/img/services/thumb-5.jpg";
import thum6 from "../../assets/img/services/thumb-6.jpg";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import Image from "next/image";
import PreTitle from "./(about)/PreTitle";
import Button from "../ui/Button";

const serviceData = [
  {
    name: "construction",
    icons: <PiWallFill />,
    title: "Construction Service",
    description:
      "we build with precision and innovating ,ensuring that every structure is strong,reliable and build to last. From foundation to finsishing touches our expertice transform ideas into reality",
    serviceList: [
      "Residential Construction",
      "Commercial Construction",
      "Renovation and Remodeling",
      "Project Management",
      "Site Development",
      "Green Building",
      "Construction Consulting",
      "Safety Management",
    ],
    thumbs: [
      {
        url: thum1,
      },
      {
        url: thum2,
      },
    ],
  },
  {
    name: "renovation",
    icons: <PiPaintRollerFill />,
    title: "Renovation Service",
    description:
      "Revitalizing spaces with our renovation services, we breathe new life into homes and businesses. Our skilled team transforms outdated interiors and exteriors into stunning, functional environments that reflect your vision.",
    serviceList: [
      "Residential Renovation",
      "Commercial Renovation",
      "Interior Design",
      "Exterior Renovation",
      "Kitchen and Bathroom Remodeling",
      "Historic Restoration",
      "Home Additions",
      "Custom Finishes",
    ],
    thumbs: [
      {
        url: thum3,
      },
      {
        url: thum4,
      },
    ],
  },
  {
    name: "restoration",
    icons: <PiWrenchFill />,
    title: "Restoration Service",
    description:
      "Our restoration services preserve the beauty and integrity of your property. From historic buildings to modern spaces, we specialize in repairing and revitalizing structures, ensuring they stand the test of time.",
    serviceList: [
      "Restoration",
      "Water Damage Restoration",
      "Fire Damage Restoration",
      "Mold Remediation",
      "Storm Damage Repair",
      "Structural Repairs",
      "Historic Preservation",
      "Emergency Restoration Services",
    ],
    thumbs: [
      {
        url: thum5,
      },
      {
        url: thum6,
      },
    ],
  },
  {
    name: "consulting",
    icons: <PiUserGearFill />,
    title: "Consulting Service",
    description:
      "Our consulting services provide expert guidance for your construction and renovation projects. With years of industry experience, we offer strategic insights, project management, and tailored solutions to ensure your success.",
    serviceList: [
      "Project Planning and Management",
      "Cost Estimation and Budgeting",
      "Site Assessment and Feasibility Studies",
      "Regulatory Compliance Consulting",
      "Sustainability and Green Building Consulting",
      "Risk Management and Mitigation",
      "Quality Assurance and Control",
      "Construction Technology Consulting",
    ],
    thumbs: [
      {
        url: thum5,
      },
      {
        url: thum6,
      },
    ],
  },
];
const Services = () => {
  const [activeTab, setActiveTab] = useState("construction");
  return (
    <section className="pt-16 xl:pt-32" id="services">
      <div className="container mx-auto">
        <div className="text-center max-w-[540px] mx-auto mb-20">
          <PreTitle text={"Our Services"} center></PreTitle>
          <h2 className="h2 mb-3">Solution We Provide</h2>
          <p className="mb-11 max-w-[480px] mx-auto">
            Offering a wide range of construction, renovation, and restoration
            services, we are your trusted partner for all your project needs.
          </p>
        </div>

        {/* tabs */}
        <Tabs
          defaultValue="construction"
          onValueChange={(value) => setActiveTab(value)}
          className="flex flex-col xl:flex-row w-full gap-[30px]"
        >
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-[30px]  h-full rounded-none p-0 bg-transparent xl:w-[345px] ">
            {serviceData.map((item, index) => {
              return (
                <TabsTrigger
                  key={index}
                  value={item.name}
                  className="w-full rounded-none 
                            h-[100px] flex items-center relative shadow-custom p-0 outline-none
                            "
                >
                  <div
                    className={`w-[100px] h-[100px] flex items-center justify-center absolute left-0 ${
                      activeTab == item.name
                        ? "bg-primary text-white"
                        : "bg-accent text-primary"
                    }`}
                  >
                    <div className="text-4xl">{item.icons}</div>
                  </div>

                  <div className="uppercase font-primary text-base font-semibold tracking-[.6px] w-[100] ml-16">
                    {item.name}
                  </div>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {/* Tab content */}
          <div className="flex-1 bg-white shadow-custom h-[490px] p-[30px]">
            {serviceData.map((item, index) => {
              return (
                <TabsContent key={index} value={item.name} className="m-0">
                  <div className="flex flex-col md:flex-row gap-[30px]">
                    {/* images */}
                    <div className="flex md:flex-col gap-5 xl:[gap-30px]">
                      {item.thumbs.map((thumb, index) => {
                        return (
                          <div
                            key={index}
                            className="relative w-[140px] xl:w-[200px] h-[140px] xl:h-[200px]"
                          >
                            <Image src={thumb.url} alt="" fill />
                          </div>
                        );
                      })}
                    </div>

                    {/* text & Button */}

                    <div>
                      <div>
                        <h3 className="h3 mb-6">{item.title}</h3>
                        <p className="mb-10">{item.description}</p>
                        {/* service list */}
                        <ul className="grid grid-cols-2 gap-4 mb-12">
                          {item.serviceList.map((service, index) => {
                            return (
                              <li
                                key={index}
                                className="flex items-center gap-4"
                              >
                                <div className="w-[6px] h-[6px] bg-accent"></div>
                                <div className="capitalize font-medium text-primary">
                                  {service}
                                </div>
                              </li>
                            );
                          })}
                        </ul>
                        {/* btn */}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              );
            })}
          </div>
        </Tabs>
      </div>
    </section>
  );
};

export default Services;
