import React from "react";
import HeroImg from "../../public/CareersAssets/culture/Join Us BG@2x.png";
import Image from "next/image";
import JobgridComponent from "@/src/components/reusableComponents/JobgridComponent";
import Link from "next/link";
import Button from "@/src/components/reusableComponents/Button";
function JoinUs() {
  return (
    <div>
      <div className="relative flex justify-center">
        <Image
          src={HeroImg}
          loading="lazy"
          placeholder="blur"
          alt={"Feos Culture"}
        />
        <div className="absolute navbar_padding_x_axis xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className=" text-2xl md:text-sm  lg:text-3xl xd:text-5xl font-bold text-white mb-1 md:mb-4 xd:mb-6">
          Join Us
          </div>
          <p className="text-[8px] md:text-xs  lg:text-lg xd:text-2xl text-white xd:max-w-[600px]">
          Apply Now to reimagine your Career
          </p>
        </div>
      </div>

      {/* cards section  */}
      <JobgridComponent />

      <div
        className={`md:grid grid-cols-4 md:w-[90%] navbar_padding_x_axis m-auto my-10 md:my-20`}
      >
        <p
          className={`text-size-card font-normal  text-left mt-5 col-span-3`}
        >
          Thank you for your interest in joining our team! If you would like to learn more about our company or inquire about potential future opportunities, please contact us. We are always interested in hearing from talented individuals who are passionate about IT and have a desire to work in a fast-paced, dynamic environment. We look forward to hearing from you!
        </p>
        <div className=" mt-3 col-span-1">
          <Link href={"/about/contactUs"}>
            <Button text="Contact Us" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default JoinUs;
