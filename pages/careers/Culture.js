import React from "react";
import card1 from "../../public/CareersAssets/culture/CL@2x.png";
import HeroImg from "../../public/CareersAssets/culture/Culture@2x.png";
import card2 from "../../public/CareersAssets/culture/FL@2x.png";
import card3 from "../../public/CareersAssets/culture/ID@2x.png";
import Image from "next/image";
import Link from "next/link";
function Culture() {
  let cultureArr = [
    {
      image: card3,
      title: "Inclusion and Diversity",
      description:
        "We believe that diversity is a strength, and we are committed to fostering an inclusive workplace where everyone feels valued and respected.",
    },
    {
      image: card2,
      title: "Flexibility",
      description:
        "We offer flexible work arrangements, including remote work options, to help our employees achieve a healthy work-life balance.",
    },
    {
      image: card1,
      title: "Collaboration",
      description:
        "We believe that collaboration is key to our success. We encourage our employees to work together, share ideas, and collaborate on projects to achieve our goals.",
    },
  ];
  return (
    <div>
        {/* hero section  */}
      <div className="relative flex justify-center">
        <Image
          src={HeroImg}
          loading="lazy"
          placeholder="blur"
          alt={"Feos Culture"}
        />
        <div className="absolute navbar_padding_x_axis xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className=" text-2xl md:text-sm  lg:text-3xl xd:text-5xl font-bold text-white mb-1 md:mb-4 xd:mb-6">
          Our Culture
          </div>
          <p className="text-[8px] md:text-xs  lg:text-lg xd:text-2xl text-white xd:max-w-[600px]">
          Cultivating a Vibrant Workplace: Exploring the Culture of Our Company
          </p>
        </div>
      </div>
      <div>
        <div className="w-full md:w-2/3 md:ml-6 my-10 md:my-20 xl:ml-28">
          <h1 className="text-2xl text-center md:text-left md:text-size-title md:py-6 font-bold">Our Work Environment</h1>
          <p className="text-size-title2 text-justify md:text-left my-4 mx-8">
            At FeOS Technologies, we believe that creating a positive work
            environment is key to our success. We are committed to providing our
            employees with a supportive, inclusive workplace where they can
            grow, thrive, and achieve their professional goals.
          </p>
        </div>
        <div>
          <div className="flex flex-col lg:flex-row items-center justify-center w-full gap-x-12 xd:gap-x-16 p-1 gap-y-12 md:gap-y-0">
            {cultureArr.map((items, i) => {
              const bottomClass =
                i === 2 ? "bottom-16 xd:bottom-24" : "bottom-16 xd:bottom-24"; // Since Grid Images are uneven, dynamically changing third card Bottom to be slightly up
              return (
                <div
                  key={i}
                  className="group relative flex flex-col items-center justify-center rounded-lg max-w-xs xd:max-w-md text-feosBlack border border-gray-200 overflow-hidden"
                >
                  <Image
                    src={items.image}
                    alt={items.title}
                    loading="lazy"
                    placeholder="blur"
                    className="group-hover:scale-110 transition-all duration-500 ease-in-out"
                  />
                  <div
                    className={`absolute m-auto px-4 inset-0 top-auto ${bottomClass} flex flex-col items-start w-fit h-fit space-y-1.5`}
                  >
                    <div className="text-lg xd:text-2xl font-bold ">
                      {items.title}
                    </div>
                    <div className="bg-primary h-[1.5px] m-auto w-full"></div>
                    <div className="text-sm xd:text-xl">
                      {items.description}
                    </div>
                  </div>
                  <button className="inline industries-knowMoreBtn absolute right-0 bottom-0 group-hover:scale-x-125 ">
                    <img src="/Arrow@2x.png" className="w-5" alt="arrow" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mt-12 md:my-16">
          <div className="flex flex-col md:flex-row justify-around items-center">
            <p className="w-full px-12 text-justify md:text-left md:w-4/6 text-sm xd:text-xl">
              If you would like to join our team or inquire about potential
              future opportunities, apply your resume to us. We are always
              interested in hearing from talented individuals who are passionate
              about IT and have a desire to work in a dynamic environment. Join
              us to reimagine your career!
            </p>
            <Link href={'/careers/JoinUs'} className="md:w-44">
              <button className="w-full px-8 py-2 mt-3 md:mt-5 rounded-full bg-gradient-to-r from-[#BE1622] to-[#E30613] md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3">
                <span className="text-[#F2F1F1] text-xs md:text-size-paragraph">
                  Join us
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Culture;
