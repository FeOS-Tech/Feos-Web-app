import Image from "next/image";
import React from "react";
import card1 from "../../public/User.png";
import HeroImg from "../../public/CareersAssets/OurPeople/Our People@2x.png";
import Link from "next/link";
function OurPeople() {
  let teamArray = [
    {
      Name: "Mohamed bin Mohideen",
      Title: "Founder & CEO",
      Image: "",
    },
    {
      Name: "Raashid Muhammed",
      Title: "Co-Founder & Technologist - Embedded Systems/IoT",
      Image: "",
    },
    {
      Name: "Syed Basha",
      Title: "UI/UX Designer",
      Image: "",
    },
  ];
  return (
    <div>
      <div className="relative flex justify-center">
        <Image
          className="hidden md:block"
          src={HeroImg}
          loading="lazy"
          placeholder="blur"
          alt={"Feos Culture"}
        />
        <Image
          className="md:hidden"
          src={HeroImg}
          loading="lazy"
          placeholder="blur"
          alt={"Feos Culture"}
        />
        <div className="absolute navbar_padding_x_axis xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className=" text-2xl md:text-sm  lg:text-3xl xd:text-5xl font-bold text-white md:mb-4 xd:mb-6">
            Our People
          </div>
          <p className="text-xs  lg:text-lg xd:text-2xl text-white xd:max-w-[600px]">
            Meet the Team: The People Behind our Company
          </p>
        </div>
      </div>
      <div className="text-center">
        <h1 className="text-size-title font-bold my-8 md:my-16">Our People</h1>
        <div className="flex flex-col md:flex-row gap-16 md:gap-4 justify-center md:justify-evenly items-center md:items-start">
          {/* {teamArray.map((item) => (
            <div className="text-center w-72">
              <div>
                <Image className="w-44 m-auto" src={card1} />
                <h1 className="text-size-title font-bold mt-6 mb-1 md:mb-4">
                  {item.Name}
                </h1>
              </div>
              <p className="text-size-title2">{item.Title}</p>
            </div>
          ))} */}
        </div>
      </div>
      <div className="my-16">
        <div className="flex flex-col md:flex-row justify-center items-center">
          <p className="w-full px-10 md:w-3/4  text-xs md:text-sm xd:text-xl text-justify">
            If you would like to join our team or inquire about potential future
            opportunities, apply your resume to us. We are always interested in
            hearing from talented individuals who are passionate about IT and
            have a desire to work in a dynamic environment. Join us to reimagine
            your career!
          </p>
          <Link href={'/careers/JoinUs'} className="md:w-44">
            <button className="w-full px-8 p-2 mt-5 md:mt-5 rounded-full bg-gradient-to-r from-[#BE1622] to-[#E30613] md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3">
              <span className="text-[#F2F1F1] text-base md:text-size-paragraph">
                Join us
              </span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OurPeople;
