import React from "react";
import Image from "next/image";
import TechnologyConsultingHero from "../../../public/servicesImages/TechnologyConsulting/TC@2x.png";
// Grids
import ITdevelopment from "../../../public/servicesImages/TechnologyConsulting/GridImages/IT Dev@2x.png";
import ServiceDelivery from "../../../public/servicesImages/TechnologyConsulting/GridImages/SD@2x.png";
import ProgramManagement from "../../../public/servicesImages/TechnologyConsulting/GridImages/PM@2x.png";
import Link from "next/link";

function TechnologyConsulting() {
  var data = [
    {
      title: "IT Development",
      desc: "We develop solutions with latest of tech that provides you the cutting edge over others",
      link: "TechnologyConsulting/ITDevelopment",
    },
    {
      title: "Service Delivery",
      desc: "Distributing efficient IT Service Delivery by meeting your business demands",
      link: "TechnologyConsulting/ServiceDelivery",
    },
    {
      title: "Program Management",
      desc: "We provide the art of Program Management by efficiently orchestrating complex projects",
      link: "TechnologyConsulting/ProgramManagement",
    },
  ];
  return (
    <div>
      <div className="Hero-section relative">
        <Image
          src={TechnologyConsultingHero}
          loading="lazy"
          placeholder="blur"
        />
        <div class="absolute flex flex-col gap-4 bottom-1/2 translate-y-1/2 left-[20%] -translate-x-[20%] w-[50%]">
          <h3 class="text-size-bigTitle text-white font-bold">
            Technology Consulting
          </h3>

          <p class="text-size-title2 text-white">
            Unlocking the Power of Innovation with Technology Consulting
          </p>
        </div>
      </div>
      <div>
        <div class="md:grid md:grid-cols-12 gap-2 w-[80%] m-auto my-9 hidden">
          {/* first card  */}
          <Link
            href={"TechnologyConsulting/ITDevelopment"}
            class="col-span-12 rounded shadow-md hover:shadow-xl h-fit relative"
          >
            <Image src={ITdevelopment} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 right-1 w-[40%]">
              <h3 class="grid-title text-feosBlack font-bold">
                IT Development
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                We develop solutions with latest of tech that provides you the
                cutting edge over others
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 2nd card  */}
          <Link
            href={"TechnologyConsulting/ServiceDelivery"}
            class="col-span-7 rounded shadow-md hover:shadow-xl h-fit relative "
          >
            <Image src={ServiceDelivery} loading="lazy" placeholder="blur" />
            <div class="absolute text-center flex flex-col gap-2 bottom-[17%] translate-y-[23%] px-16">
              <h3 class="grid-title text-feosBlack font-bold">
                Service Delivery
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Distributing efficient IT Service Delivery by meeting your
                business demands
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 3 rd Card */}
          <Link
            href={"TechnologyConsulting/ProgramManagement"}
            class="col-span-5 relative rounded shadow-md hover:shadow-xl h-fit"
          >
            <Image src={ProgramManagement} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 text-center bottom-[17%] translate-y-[23%] px-4">
              <h3 class="grid-title text-feosBlack font-bold">
                Program Management
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph  text-textDarkGrey px-6">
                We provide the art of Program Management by efficiently
                orchestrating complex projects
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
        </div>
        <div className="block md:hidden">
          {data.map((item) => (
            <Link
              href={item.link}
              className="border relative border-black max-w-[320px] mx-auto rounded-lg text-left p-7 flex flex-col gap-2 my-5 py-14"
            >
              <h1 className="text-size-bigTitle font-bold">{item.title}</h1>
              <div className="bg-primary w-60 h-[1px]"></div>
              <p className="text-size-card font-normal mt-1">{item.desc}</p>
              <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
                <img src="/Arrow.png" className="w-5" alt="arrow" />
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TechnologyConsulting;
