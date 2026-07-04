import Button from "@/src/components/reusableComponents/Button";
import { automotive, consumer, health } from "@/src/helpers/industryData";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SlugTemplateIndustries = ({ category }) => {
  let data;
  // Switch Case based on the router query--- catgrory data for the respective pages gets added
  switch (category) {
    case "health":
      data = health;
      break;
    case "automotive":
      data = automotive;
      break;
    case "consumer":
      data = consumer;
      break;
    default:
      data = null;
  }

  return (
    <main>
      {data?.map((items, i) => {
        const { subContent, offerings, benefits } = items;
        return (
          <main key={i}>
            {/* Hero-section */}
            <div className="relative flex justify-center">
              <Image
                src={items?.image}
                loading="lazy"
                placeholder="blur"
                alt={items?.title}
              />
              <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
                <div className="text-sm lg:text-3xl xd:text-5xl font-bold text-white mb-4 xd:mb-6">
                  {items?.title}
                </div>
                <p className="text-xs lg:text-lg xd:text-2xl text-white max-w-md xd:max-w-[600px]">
                  {items?.description}
                </p>
              </div>
            </div>
            {/* Sub-section */}
            <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24 w-full h-full">
              {subContent.map((content, i) => {
                const { title, description, image } = content;
                return (
                  <article
                    key={i}
                    className="w-full flex flex-col lg:flex-row justify-between"
                  >
                    <div className="p-3 w-fit h-fit m-auto flex flex-col items-start justify-center text-feosBlack gap-y-6 xd:gap-y-9 ">
                      <p className="font-bold text-2xl xd:text-3xl max-w-sm xl:max-w-md xd:max-w-lg ">
                        {title}
                      </p>
                      <p className="text-base xd:text-xl max-w-xs xl:max-w-xl xd:max-w-[850px]">
                        {description}
                      </p>
                    </div>
                    <div className="mx-auto lg:mx-0 lg:w-fit h-full flex gap-x-4 xd:gap-x-8 ">
                      <div className="">
                        <Image
                          src={image[0]}
                          loading="lazy"
                          placeholder="blur"
                          alt="Sub Title imgs"
                          className="w-60 xd:w-80"
                        />
                      </div>
                      <div className="w-fit flex flex-col justify-between flex-grow ">
                        {image.slice(1, 3).map((img, i) => {
                          return (
                            <div key={i} className="">
                              <Image
                                src={img}
                                loading="lazy"
                                placeholder="blur"
                                alt="Sub Title imgs"
                                className="w-60 xd:w-72"
                              />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </article>
                );
              })}
            </section>
            {/* Offerings*/}
            <section className="flex flex-col mt-8 md:mt-16 lg:mt-20 xd:mt-24">
              <div className="mx-auto w-fit grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-center justify-center gap-x-10 xd:gap-x-20 p-1 gap-y-3 xl:gap-y-0">
                <div className="w-full mb-3 lg:mb-12 xd:mb-16 mx-auto flex font-bold text-2xl xd:text-4xl text-feosBlack md:col-span-2 xl:col-span-3 ">
                  Our Offerings
                </div>
                {offerings.map((items, i) => {
                  const bottomClass =
                    i === 2
                      ? "bottom-16 xd:bottom-24"
                      : "bottom-14 xd:bottom-24"; // Since Grid Images are uneven, dynamically changing third card Bottom to be slightly up
                  return (
                    <div
                      key={i}
                      className="group relative flex flex-col items-center justify-center rounded-lg max-w-xs xd:max-w-md text-feosBlack border border-gray-300 shadow-lg overflow-hidden"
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
                      <button className="industries-knowMoreBtn absolute right-0 bottom-0 group-hover:scale-x-125 ">
                        <img src="/Arrow@2x.png" className="w-5" alt="arrow" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
            {/* Benefits */}
            <section className="w-full mt-8 md:mt-16 lg:mt-20 xd:mt-24 flex flex-col items-center">
              <div className="mx-auto w-fit grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-x-4 xd:gap-x-4 gap-y-3 xl:gap-y-0">
                <div className="w-full mb-3 lg:mb-12 xd:mb-16 mx-auto font-bold text-2xl xd:text-4xl text-feosBlack col-span-2 md:col-span-3 lg:col-span-4 xl:col-span-6">
                  Your Benefits
                </div>
                {benefits.map((items, i) => {
                  return (
                    <div key={i} className="flex flex-col w-fit items-center">
                      <Image
                        src={items.image}
                        loading="lazy"
                        placeholder="blur"
                        alt={items.title}
                        className="w-40 xd:w-60"
                      />
                      <p className="w-36 xd:w-52 pt-5 xd:pt-8 text-center text-feosBlack text-xs md:text-base xd:text-xl">
                        {items.title}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
            {/* Footer */}
            <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24 flex flex-col lg:flex-row justify-center items-center mx-auto gap-x-2 xl:gap-x-6 xd:gap-x-5">
              <div className="text-lg lg:text-base xd:text-3xl text-feosBlack font-bold max-w-lg xl:max-w-3xl xd:max-w-7xl text-center md:text-start">
                {items.footer}
              </div>
              <div className="mt-3 lg:mt-0">
                <Link href={"/about/contactUs"}>
                  <Button text="Contact Us" />
                </Link>
              </div>
            </section>
          </main>
        );
      })}
    </main>
  );
};

export default SlugTemplateIndustries;
