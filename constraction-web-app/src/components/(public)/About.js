import PreTitle from "./(about)/PreTitle";
import Image from "next/image";
import imageLink from "@/assets/img/about/signature.svg";
import imageLink2 from "@/assets/img/about/img.jpg";
import Button from "../ui/Button";
import { fadeIn } from "@/assets/variants";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="pt-16 xl:pt-32">
      <div className="container mx-auto">
        <div className="flex flex-col gap-12 xl:gap-0 xl:flex-row xl:items-center">
          {/* text */}
          <div className="flex-1">
            <motion.div
              variants={fadeIn("left", 0.4)}
              initial="hidden"
              whileInView={"show"}
              viewport={{ once: false, amount: 0.8 }}
              className="max-w-[540px]"
            >
              {/* pre title */}
              <div>
                <PreTitle text={"About Us"}></PreTitle>
                <h2 className="h2 mb-6">
                  {" "}
                  Focused on Excellence In Every Project
                </h2>
                <p className="mb-11">
                  Our unwavering commitment to excellence drives us to deliver
                  top-notch solutions that exceed expectations. With a focus on
                  quality, innovation, and customer satisfaction, we strive to
                  be the best in the industry.
                </p>

                <div className="w-max flex flex-col text-right mb-10">
                  <Image src={imageLink} width={154} height={38} alt=""></Image>
                  <p>Company CEO</p>
                </div>

                <Button text={"Contact Us"}></Button>
              </div>
            </motion.div>
          </div>

          {/* img */}
          <div className="flex-1 xl:flex xl:justify-center">
            <div className="xl:w-[444px] xl:h-[493px] relative">
              {/* bg */}
              <div className="hidden xl:flex w-[444px] h-[493px] bg-accent absolute -top-4 -left-4 -z-10"></div>
              <Image src={imageLink2} width={444} height={493} alt=""></Image>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
