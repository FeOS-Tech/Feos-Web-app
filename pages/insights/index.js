import React from "react";
// import Cloud_Computing from "../../public/InsightsImages/section/cloudComputing/CloudBg@2x.png";
import Image from "next/image";

import { useRouter } from "next/router";
import { pages } from "@/src/helpers/allRoutes";
import { insights } from "@/src/helpers/data";

const Insights = () => {
  // text-[28px] md:text-4xl 2xl:text-6xl

  const router = useRouter();

  return (
    <main className="">
      {/* 2xs:w-[245px] xs:w-[350px] */}
      <header className="my-8 xs:my-10 lg:my-24 2xl:my-32 xd:my-36 px-8 xs:px-10 mx-auto w-full flex flex-col items-center justify-center">
        <div className="flex text-size-title text-feosBlack font-extrabold">
          <span className="hidden md:block mr-3">Our</span>Insights & Stories
        </div>
        <div className="mt-1 2xl:mt-[10px] text-center text-size-card text-textDarkGrey font-normal ">
          From insights to action, everything you need about technology is at
          your fingetips
        </div>
      </header>

      <section className="px-5 xs:px-8 space-y-12 md:space-y-16 lg:space-y-24">
        {insights.map((item, i) => {
          return (
            <div
              key={i}
              className="industries-card-zoom"
              onClick={() => {
                router.push(
                  item.link
                  //   {
                  //   pathname: `${pages.insights}/${item.slug.replace(/ /g, "")}`,
                  //   // query: item,
                  // }
                );
              }}
            >
              <Image
                src={item.image}
                alt={item.title}
                loading="lazy"
                placeholder="blur"
                className="industries-card-zoom-image"
                style={{ objectFit: "cover" }}
              />
              <div
                className={`card-zoom-text ${item.color === "white" ? "text-white" : "text-feosBlack"
                  }  `}
              >
                <div className="mx-auto text-size-bigTitle font-semibold">
                  {item.title}
                </div>
                <div className="mx-auto text-size-title2 mt-3 md:mt-4 xd:mt-6 font-normal">
                  {item.description}
                </div>
              </div>
              {/* <button className="industries-knowMoreBtn absolute right-0 bottom-0 ">
                Know more
              </button> */}
              <button className="industries-knowMoreBtn absolute right-0 bottom-0 ">
                <img src="/Arrow@2x.png" className="w-5" alt="arrow" />
              </button>
            </div>
          );
        })}
      </section>
    </main>
  );
};

export default Insights;
