import Image from "next/image";
import { useState, useEffect } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import CarouselImage1Mob from "../../public/carouselImages/Slide 1 M@2x.png";
import CarouselImage1Desktop from "../../public/carouselImages/Slide 1@2x.png";
import CarouselImage2Mob from "../../public/carouselImages/Slide 2 M@2x.png";
import CarouselImage2Desktop from "../../public/carouselImages/Slide 2@2x.png";
import CarouselImage3Mob from "../../public/carouselImages/Slide 3 M@2x.png";
import CarouselImage3Desktop from "../../public/carouselImages/Slide 3@2x.png";
import CarouselImage4Mob from "../../public/carouselImages/Slide 4 M@2x.png";
import CarouselImage4Desktop from "../../public/carouselImages/Slide 4@2x.png";
import Link from "next/link";

export default function Carousel({
  autoSlide = true,
  autoSlideInterval = 6000,
}) {
  const [curr, setCurr] = useState(0);

  const slides = [
    {
      textHeading: "Meet our Experts in Embedded Systems",
      link: "/services/Training",
      textSecondary:
        "Train with our Experienced Specialists in Embedded Systems Technology",
      image: "/carouselImages/Slide 1 M@2x.png",
      deskTopImage: CarouselImage1Desktop,
    },
    {
      textHeading: "Travel with our Exciting Talents in DevOps",
      link: "/services/ApplicationServices",
      textSecondary:
        "Your DevOps and Automation Implementation made easier with our DevOps Engineers",
      image: "/carouselImages/Slide 2 M@2x.png",
      deskTopImage: CarouselImage2Desktop,
    },
    {
      textHeading: "ServiceNow is now for Everyone",
      link: "/services/StaffAugmentation",
      textSecondary:
        "Hiring skilled ServiceNow Programmers is now possible due to our Staff Augmentation",
      image: "/carouselImages/Slide 3 M@2x.png",
      deskTopImage: CarouselImage3Desktop,
    },
    {
      textHeading: "Sync-up with our Graphic Artists",
      link: "/services/Training",
      textSecondary:
        "We create the best artistic designs that makes your Business to succeed",
      image: "/carouselImages/Slide 4 M@2x.png",
      deskTopImage: CarouselImage4Desktop,
    },
  ];

  const prev = () =>
    setCurr((curr) => (curr === 0 ? slides.length - 1 : curr - 1));
  const next = () =>
    setCurr((curr) => (curr === slides.length - 1 ? 0 : curr + 1));

  useEffect(() => {
    if (!autoSlide) return;
    const slideInterval = setInterval(next, autoSlideInterval);
    return () => clearInterval(slideInterval);
  }, []);
  return (
    <div className="overflow-hidden relative home-b-margin">
      {/* desk top  */}
      <section className="hidden md:block">
        <div
          className="flex transition-transform ease-out duration-500"
          style={{ transform: `translateX(-${curr * 100}%)` }}
        >
          {slides.map((item, index) => (
            <Image
              key={index}
              src={item.deskTopImage}
              alt={item.textHeading}
              loading="lazy"
              placeholder="blur"
            />
          ))}
        </div>
      </section>
      {/* Mobile  */}
      <section className="block md:hidden">
        <div
          className="flex transition-transform ease-out duration-500"
          style={{ transform: `translateX(-${curr * 100}%)` }}
        >
          {slides.map((item, index) => (
            <img
              key={index}
              src={item.image}
              alt={item.textHeading}
              // loading="eager"
              // placeholder="blur"
            />
          ))}
        </div>
      </section>
      <div className="absolute inset-0 flex items-center justify-between p-4 z-40">
        <button
          onClick={prev}
          className="p-1 rounded-full shadow bg-white/50 text-gray-800 hover:bg-white"
        >
          <FiChevronLeft size={20} />
        </button>
        <button
          onClick={next}
          className="p-1 rounded-full shadow bg-white/50 text-gray-800 hover:bg-white"
        >
          <FiChevronRight size={20} />
        </button>
      </div>
      {/* text  */}
      {/* <div className="absolute top-[20%] bg-blue-600 -translate-y-1/4 left-1/2 translate-x-1/2 lg:left-1/4 lg:-translate-x-1/4"> */}
      <div className=" navbar_padding_x_axis absolute -top-[50%] md:-top-[5%] md:right-[60%]  md:translate-x-1/4 bottom-0 left-[12%]  right-[12%] md:left-0 flex flex-col justify-center">
        {slides.map((item, index) => (
          <div
            className="flex absolute right-0 left-0 items-center justify-center"
            key={index}
          >
            <div
              className={`transition-all rounded-sm text-center md:text-left`}
            >
              <h1 className="xd:leading-[60px] text-size-bigTitle  font-bold text-[#E5E5E5]">
                {curr == index && item.textHeading}
              </h1>
              <p className="font-light mt-1 md:mt-3 max-w-xl text-[#E5E5E5] text-size-title2">
                {curr == index && item.textSecondary}
              </p>
              {curr == index && (
                <Link href={item.link}>
                  <button className="p-2 z-50 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph bg-gradient-to-r from-[#BE1622] to-[#E30613] md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3">
                    Let's get Started
                  </button>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-4 right-0 left-0">
        <div className="flex items-center justify-center gap-2">
          {slides.map((_, i) => (
            <>
              <div
                className={`
              transition-all w-3 h-3 bg-white rounded-sm
              ${curr === i ? "p-2" : "bg-opacity-50"}
            `}
              />
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
