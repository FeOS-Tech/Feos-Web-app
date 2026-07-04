import React from "react";
import Image from "next/image";
import ApplicationServicesHero from "../../../public/servicesImages/training/TR@2x.png";
// Grids
import embeddedSystem from "../../../public/servicesImages/training/GridImages/ES@2x.png";
import serviceNow from "../../../public/servicesImages/training/GridImages/SN@2x.png";
import embeddedDevops from "../../../public/servicesImages/training/GridImages/ED@2x.png";
import MernStack from "../../../public/servicesImages/training/GridImages/MS@2x.png";
import Snow2 from "../../../public/servicesImages/training/GridImages/GD@2x.png";
import cloudComputing from "../../../public/servicesImages/training/GridImages/CC@2x.png";
import Link from "next/link";

function Training() {
  var data = [
    {
      title: `Embedded System`,
      image: embeddedSystem,
      desc: "Train with our Experienced Specialists in Embedded Systems Technology",
      Link: "Training/EmbeddedSystems",
      colSpan: "7",
      rowspan: "1",
      orientation: "L",
      textalign: "",
    },
    {
      title: `ServiceNow`,
      image: serviceNow,
      desc: "Join our program to empower IT personnel with ServiceNow expertise",
      Link: "Training/ServiceNow",
      colSpan: "5",
      rowspan: "1",
      orientation: "P",
      textalign: "",
    },
    {
      title: `Embedded DevOps`,
      image: embeddedDevops,
      desc: "Train with us to Integrate DevOps into Embedded Systems Development for Improved Efficiency",
      Link: "Training/EmbeddedDevOps",
      colSpan: "7",
      rowspan: "1",
      orientation: "L",
      textalign: "right",
    },
    {
      title: `Visual Design`,
      image: Snow2,
      desc: "Learn the art of Design by building expertise in Visual Design",
      Link: "Training/VisualDesign",
      colSpan: "4",
      rowspan: "1",
      orientation: "P",
      textalign: "right",
    },
    {
      title: `MERN Stack`,
      image: MernStack,
      desc: "Build Dynamic Web Applications with Cutting-Edge Technology by learning MERN Stack",
      Link: "Training/MERNStack",
      colSpan: "5",
      rowspan: "1",
      orientation: "P",
      textalign: "right",
    },
    {
      title: `Cloud Computing`,
      image: cloudComputing,
      desc: "Master Cloud Computing to elevate IT Professionals' skills and proficiency",
      Link: "Training/CloudComputing",
      colSpan: "3",
      rowspan: "1",
      orientation: "P",
      textalign: "right",
    },
  ];
  return (
    <div>
      <div className="Hero-section relative">
        <Image
          src={ApplicationServicesHero}
          loading="lazy"
          placeholder="blur"
        />
        <div class="absolute flex flex-col gap-4 bottom-1/2 translate-y-1/2 left-[20%] -translate-x-[20%] w-[50%]">
          <h3 class="text-size-bigTitle text-white font-bold">Training</h3>

          <p class="text-size-title2 text-white">
            Empowering Tech Skills through Training for Success in Industry
          </p>
        </div>
      </div>
      <div>
        <div class="md:grid md:grid-cols-12 gap-2 w-[80%] m-auto my-9 hidden">
          {/* first card  */}
          <Link
            href={"Training/EmbeddedSystems"}
            class="md:col-span-7 rounded shadow-md hover:shadow-xl h-fit relative"
          >
            <Image src={embeddedSystem} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 left-6 w-[50%]">
              <h3 class="grid-title text-feosBlack font-bold">
                Embedded Systems
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Train with our Experienced Specialists in Embedded Systems
                Technology
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 2nd card  */}
          <Link
            href={"Training/ServiceNow"}
            class="row-span-2 md:col-span-5 rounded shadow-md hover:shadow-xl h-fit relative "
          >
            <Image src={serviceNow} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-[20%] translate-y-[20%] px-10">
              <h3 class="grid-title text-feosBlack font-bold">ServiceNow</h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-center text-textDarkGrey">
                Join our program to empower IT personnel with ServiceNow
                expertise
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 3 rd Card */}
          <Link
            href={"Training/EmbeddedDevOps"}
            class="md:col-span-7 relative rounded shadow-md hover:shadow-xl h-fit"
          >
            <Image src={embeddedDevops} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 text-center right-1 bottom-1/2 w-[50%] translate-y-1/2 px-4">
              <h3 class="grid-title text-feosBlack font-bold">
                Embedded DevOps
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph  text-textDarkGrey px-6">
                Train with us to Integrate DevOps into Embedded Systems
                Development for Improved Efficiency
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 4 th card  */}
          <Link
            href={"Training/VisualDesign"}
            class="rounded md:col-span-4 relative shadow-md hover:shadow-xl  h-fit"
          >
            <Image src={Snow2} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-[20%] translate-y-[20%] px-10">
              <h3 class="grid-title text-feosBlack font-bold">Visual Design</h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Learn the art of Design by building expertise in Visual Design
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          <Link
            href={"Training/MERNStack"}
            class="md:col-span-5 rounded relative shadow-md hover:shadow-xl h-fit "
          >
            <Image src={MernStack} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-[20%] translate-y-[20%] px-10">
              <h3 class="grid-title text-feosBlack font-bold">MERN Stack</h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Build Dynamic Web Applications with Cutting-Edge Technology by
                learning MERN Stack
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          <Link
            href={"Training/CloudComputing"}
            class="md:col-span-3 rounded relative shadow-md hover:shadow-xl h-full"
          >
            <Image src={cloudComputing} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-[20%] translate-y-[20%] px-10">
              <h3 class="grid-title text-feosBlack font-bold">
                Cloud Computing
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Master Cloud Computing to elevate IT Professionals' skills and
                proficiency
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
        </div>

        {/* mobile cards  */}
        <div className="block md:hidden">
          {data.map((item) => (
            <Link
              href={item.Link}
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

        {/* <div className="w-full h-1 bg-red-600"></div>
        <div class="md:grid md:grid-cols-12 grid-flow-dense gap-2 w-[80%] m-auto my-9">
          {data.map((item) => (
            <div
              class={`md:col-span-${item.colSpan} md:row-span-${item.rowspan} rounded shadow-md hover:shadow-xl h-fit relative`}
            >
              <Image src={item.image} loading="lazy" placeholder="blur" />
              <div
                class={`${
                  item.orientation === "P"
                    ? "absolute flex flex-col gap-2 bottom-[20%] translate-y-[20%] px-10 w-full h-fit"
                    : item.textalign === "right"
                    ? // ? "absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 right-6 w-[50%] h-fit"
                      "absolute flex flex-col gap-2 text-center right-1 bottom-1/2 w-[50%] translate-y-1/2 px-4"
                    : "absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 left-6 w-[50%] h-fit"
                } `}
              >
                <h3 class="grid-title text-feosBlack font-bold">
                  {item.title}
                </h3>
                <div className="bg-primary h-[1.5px] m-auto w-full"></div>
                <p class=" grid-paragraph text-textDarkGrey">{item.desc}</p>
              </div>
              <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
                <img src="/Arrow.png" className="w-5" alt="arrow" />
              </button>
            </div>
          ))}
        </div> */}
      </div>
    </div>
  );
}

export default Training;
