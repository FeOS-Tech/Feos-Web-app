import Image from "next/image";
import React from "react";
import employee from "../../public/imageAssets/Join Us BG@2x copy.png";
import employeeDesktop from "../../public/imageAssets/Join Us BG@2x.png";
import Link from "next/link";


const WantToJoinUs = () => {
  return (
    <div className="my-5 mt-9 flex flex-col items-center justify-center">
      <h1 className="text-primary text-size-title2 font-medium tracking-[4px]">
        WANT TO JOIN US?
      </h1>
      <h2 className="text-size-title mb-6 text-feosBlack font-semibold">
        Reimagine your Career
      </h2>
      <div className="w-full  relative rounded-lg ">
        <Image
          src={employee}
          loading="lazy"
          placeholder="blur"
          className="rounded-lg md:hidden"
        />
        <Image
          src={employeeDesktop}
          loading="lazy"
          placeholder="blur"
          className="rounded-lg hidden md:block"
        />
        <div className="absolute top-0 w-full h-full rounded-lg">
          <div className="flex flex-col mt-10 md:my-7 960px:my-12 xl:my-20 2xl:my-30 xd:my-35 items-end">
            <p className=" text-size-title2 w-44 md:w-auto  md:pl-[50%] mx-7 md:mx-5 960px:mx-10  xl:mx-40 2xl:mx-64 xd:mx-80 text-[#E5E5E5] text-center md:text-left md:leading-tight xl:leading-6 xd:leading-9">
              Your career is about what you want to be and who you want to be.
              It’s about bringing your skills, your curiosity and your best true
              self to your work.
              <br />
              <br />
              Here, you’ll match your ingenuity with the latest technology to
              make incredible things.
            </p>
            <Link href={'/careers/JoinUs '} className="pr-[15%] md:pr-[24%]">
              <button className="py-1 md:py-2 px-8 mt-5 md:mt-5 xl:mt-8 rounded-full bg-gradient-to-r from-[#BE1622] to-[#E30613]">
                <span className=" text-size-paragraph text-[#F2F1F1]">Apply Now</span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WantToJoinUs;
