import React from "react";
import Image from "next/image";

import Health from "../../public/industriesImages/Health@2x.png";
import Automotive from "../../public/industriesImages/Automotive@2x.png";
import ConsumerGoods from "../../public/industriesImages/Consumer@2x.png";
import Link from "next/link";

const Industries = () => {
  const industries = [
    {
      link: "health",
      title: "Health",
      description:
        "Improving access, experience and outcomes with tech + human ingenuity.",
      image: Health,
    },
    {
      link: "automotive",
      title: "Automotive",
      description:
        "Discover how we’re helping automotive companies drive the mobility ecosystem forward.",
      image: Automotive,
    },
    {
      link: "consumer",
      title: "Consumer Goods",
      description:
        "Driving consumer goods innovation, technology transformation and personalized customer experiences.",
      image: ConsumerGoods,
    },
  ];

  return (
    <main>
      <header className="mx-auto my-8 md:my-12 lg:my-16 xd:my-24 2xs:w-[245px] md:w-full flex flex-col items-center justify-center">
        <div className="flex text-size-title text-feosBlack font-bold">
          Our Industries
        </div>
        <div className="mt-2 2xl:mt-3 text-center text-xs xl:text-base  xd:text-xl text-textDarkGrey font-normal ">
          Discover how we’re helping different Industries drive the tech
          ecosystem forward.
        </div>
      </header>
      <section className="">
        {industries.map((items, i) => {
          return (
            // <Link key={i} href={items.link}>
            <Link
              key={i}
              href="/industries/[category]"
              as={`/industries/${items.link}`}
              className="flex mb-12 lg:mb-24 xd:mb-32 last:mb-0"
            >
              <div className="industries-card-zoom ">
                <Image
                  src={items.image}
                  alt={items.title}
                  loading="lazy"
                  placeholder="blur"
                  className="industries-card-zoom-image"
                />
                <div className="industries-card-zoom-text">
                  <div className="text-xl lg:text-3xl xd:text-[56px] font-bold">
                    {items.title}
                  </div>
                  <div className="text-xs md:text-sm lg:text-base xd:text-2xl font-light">
                    {items.description}
                  </div>
                </div>
                <button className="industries-knowMoreBtn absolute right-0 bottom-0 ">
                  <img src="/Arrow@2x.png" className="w-5" alt="arrow" />
                </button>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
};

export default Industries;
