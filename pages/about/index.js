import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/src/components/reusableComponents/Button";
import AboutMainBG from "../../public/aboutUsImages/About FeOS@2x.png"; // Main bg
import AboutMainBGMobile from "../../public/aboutUsImages/About FeOS Mobile@3x.png"; // Main bg Mobile

import CustomerObsession from "../../public/aboutUsImages/principles/Customer.svg";
import BuildTrust from "../../public/aboutUsImages/principles/Trust.svg";
import Ownership from "../../public/aboutUsImages/principles/Ownership.svg";
import Innovation from "../../public/aboutUsImages/principles/Innovation.svg";
import Operational from "../../public/aboutUsImages/principles/Operational.svg";

import Leadership from "../../public/aboutUsImages/LD@2x.png";
import Newsroom from "../../public/aboutUsImages/NR@2x.png";
import Articles from "../../public/aboutUsImages/AR@2x.png";

const About = () => {
  const statistics = [
    {
      title: "10+",
      description: "Employees Globally",
    },
    {
      title: "10+",
      description: "Satisfied Clients",
    },
    {
      title: "3+",
      description: "Countries Served",
    },
  ];

  const principles = [
    {
      title: "Customer Obsession",
      image: CustomerObsession,
    },
    {
      title: "Build Trust",
      image: BuildTrust,
    },
    {
      title: "Ownership",
      image: Ownership,
    },
    {
      title: "Innovation on behalf of Customer",
      image: Innovation,
    },
    {
      title: "Operational Excellence",
      image: Operational,
    },
  ];

  const articles = [
    {
      link: "/about/leadership",
      title: "Leadership",
      description:
        "Our executive leadership team has 21 years of experience in the field.",
      image: Leadership,
    },
    {
      link: "/about/NewsRoom",
      title: "News Room",
      description:
        "See through the latest reports and trends across the Industry.",
      image: Newsroom,
    },
    {
      link: "/about/articles",
      title: "Articles",
      description:
        "From cloud, AI and data to the metaverse, this is the place where new ideas come alive.",
      image: Articles,
    },
  ];

  return (
    <main>
      <header className="mx-auto my-8 md:my-12 lg:my-16 xd:my-24 2xs:w-[245px] xs:w-80 lg:w-full flex flex-col items-center justify-center">
        <div className="flex text-size-title text-feosBlack font-bold">
          About FeOS
        </div>
        <div className="mt-2 2xl:mt-3 text-center text-xs xl:text-base  xd:text-xl text-textDarkGrey font-normal max-w-3xl xd:max-w-4xl ">
          FeOS Technologies is a technology company in IT Consultation, Software
          Development and Training. We specialize in the the field of Embedded
          Systems, Embedded DevOps, ServiceNow, Graphic Design, MERN Stack,
          Cloud Computing, Program Management and Service Delivery.
        </div>
      </header>
      {/* {Hero Bg} */}
      <section className="relative w-full PX-14">
        <Image
          src={AboutMainBG}
          className="hidden md:inline"
          loading="lazy"
          placeholder="blur"
          alt="about-us"
        />
        <Image
          src={AboutMainBGMobile}
          className="md:hidden"
          loading="lazy"
          placeholder="blur"
          alt="about-us"
        />
        <div
          className="absolute mx-auto md:mx-0 top-6 md:top-0 md:my-auto md:left-8 lg:left-20 xd:left-48 inset-0 flex justify-start items-center text-center md:text-start w-64 md:w-96 xd:w-[510px] h-fit text-feosBlack text-3xl
          md:text-3xl lg:text-5xl xd:text-6xl font-extrabold leading-normal  lg:leading-[3.8rem] xd:leading-[5.3rem]"
        >
          Building Trust by Catering to Delivery and Customer Experience
        </div>
      </section>
      {/* {Cards} */}
      {/* <section className="px-3 mx-auto w-full mt-12 lg:mt-24 xd:mt-36 flex justify-center items-center flex-wrap gap-x-40 xd:gap-x-72 gap-y-4 lg:gap-y-0">
        {statistics.map((items, i) => {
          return (
            <section className="w-fit">
              <div className="statsCard">
                <p className="text-xl md:text-4xl xd:text-5xl">{items.title}</p>
                <p className="text-2xl md:text-2xl xd:text-4xl">
                  {items.description}
                </p>
              </div>
            </section>
          );
        })}
      </section> */}
      {/* {Principles} */}
      <main className="px-3 mt-12 lg:mt-24 xd:mt-36">
        <header className="mx-auto 2xs:w-[300px] xs:w-[350px] md:w-full flex flex-col items-center justify-center">
          <div className="flex text-size-title text-feosBlack font-bold">
            Our Guiding Principles
          </div>
          <div className="mt-2 2xl:mt-3 text-center text-xs xl:text-base  xd:text-xl text-textDarkGrey font-normal ">
            We are a company driven by the following principles:
          </div>
        </header>
        <section className="md:mx-auto md:w-full mt-10 md:mt-12 lg:mt-14 xd:mt-24 flex justify-center flex-wrap md:gap-x-14 xd:gap-x-20 gap-y-4 lg:gap-y-0">
          {principles.map((items, i) => {
            const imageWidth =
              i === 2 ? "w-24 md:w-32 xd:w-36" : "w-20 md:w-28 xd:w-32";
            const divWidth =
              i === 2
                ? "flex flex-col w-full md:w-fit items-center justify-center"
                : "flex flex-col w-fit items-center justify-center";
            return (
              <div key={i} className={divWidth}>
                <Image
                  src={items.image}
                  loading="lazy"
                  // placeholder="blur"
                  alt={items.title}
                  className={imageWidth}
                />
                <p className="flex items-center justify-center text-center m-auto w-40 xd:w-60 pt-6 xd:pt-8 text-feosBlack font-bold text-sm md:text-base xd:text-2xl">
                  {items.title}
                </p>
              </div>
            );
          })}
        </section>
        <Link
          href={"/careers/JoinUs"}
          className="flex items-center justify-center mx-auto mt-7 xd:mt-14 "
        >
          <Button text="Know more" />
        </Link>
      </main>
      {/* {Articles} */}
      <section className="mt-12 lg:mt-24 xd:mt-36 mb-4">
        {articles.map((items, i) => {
          return (
            <Link key={i} href={items.link}>
              <div
                className="about-card"
                // className="industries-card-zoom mx-8 md:mx-auto mb-12 lg:mb-20 xd:mb-24 md:w-[640px] lg:w-[940px] xl:w-[1024px] xd:w-[1440px] h-28 md:h-52 lg:h-60 xd:h-80"
              >
                <Image
                  src={items.image}
                  loading="lazy"
                  placeholder="blur"
                  alt={items.title}
                  className="about-card-image"
                  // className="industries-card-zoom-image"
                  style={{ objectFit: "cover" }}
                />
                <div className="about-card-text text-shadow">
                  <div className="text-[28px] md:text-4xl xd:text-[56px] font-bold">
                    {items.title}
                  </div>
                  <div className="text-[8px] xl:text-xl xd:text-2xl mt-2 md:mt-3 xd:mt-6 font-normal">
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

export default About;
