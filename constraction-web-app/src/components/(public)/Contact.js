import { RiChat1Line, RiMapPin2Fill, RiSmartphoneLine } from "react-icons/ri";
import Form from "./(contact)/Form";
import SocialIcons from "../social/SocialIcons";

const Contact = () => {
  return (
    <section id="contact" className="pt-16 xl:pt-32px">
      <div className="container mx-auto">
        <div className="w-full xl:h-[730px] shadow-custom p-4 xl:p-8 xl:px-[90px] xl:py-[36px] border-t-4 border-accent">
          <div className="flex flex-col xl:flex-row h-full gap-[40px] xl:gap-[90px]">
            {/* info */}
            <div className="w-full xl:max-w-[380px] xl:pr-[70px] xl:border-border/40 h-[640px]">
              <h4 className="text-[26px] font-primary font-bold mb-6">
                Contact us!
              </h4>
              <p className="mb-9">
                Contrary to popular belief, Lorem Ipsum is not simply random
                text. It has roots in a piece of classical Latin literature from
                45 BC
              </p>

              {/* Contact items */}
              <div className="flex flex-col gap-[40px] mb-16">
                {/* items */}
                <div className="flex items-start gap-[20px]">
                  <div>
                    <RiChat1Line className="text-[28px] text-accent" />
                  </div>
                  <div className="">
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Chat with us
                    </h5>
                    <p className="mb-4">Our Friendly team is hear to help</p>
                    <p className="font-semibold text-primary">hi@urban.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-[20px]">
                  <div>
                    <RiMapPin2Fill className="text-[28px] text-accent" />
                  </div>
                  <div className="">
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Office
                    </h5>
                    <p className="mb-4"> Come and say hello at out office.</p>
                    <p className="font-semibold text-primary">
                      120 Brimstone Ave ,Dallas ,Tx 75,USA
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-[20px]">
                  <div>
                    <RiSmartphoneLine className="text-[28px] text-accent" />
                  </div>
                  <div className="">
                    <h5 className="text-[22px] font-semibold font-primary leading-none mb-2">
                      Phone
                    </h5>
                    <p className="mb-4">Mon- Fri 9am to 10pm</p>
                    <p className="font-semibold text-primary">
                      +1 (5555) 000-0000
                    </p>
                  </div>
                </div>
              </div>
              <SocialIcons
                containerStyles={"flex gap-[40px]"}
                iconStyles={"text-primary text-[20px]"}
              />
            </div>
            {/* form */}
            <div className="flex-1 ">
              <h2 className="h2 mb-3">Request A Quote</h2>
              <p className="mb-9">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>
              <Form />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
