import React from "react";
import Image from "next/image";
import ApplicationServicesHero from "../../public/servicesImages/staffAugmentation/top@2x.png";
// Grids
import embeddedDevops from "../../public/servicesImages/staffAugmentation/GridImages/ED@2x.png";
import embeddedSystem from "../../public/servicesImages/staffAugmentation/GridImages/ES@2x.png";
import serviceNow from "../../public/servicesImages/staffAugmentation/GridImages/SN@2x.png";
import Link from "next/link";

function StaffAugmentation() {

  let data = [
    {
      title:"Embedded Systems",
      desc:"Make your team with expertise for the development of embedded systems.",
      link:"StaffAugmentation/EmbeddedSystems",
    },
    {
      title:"Embedded DevOps",
      desc:"Fill the skill gaps in order to enhance the development and deployment processes.",
      link:"StaffAugmentation/EmbeddedDevOps",
    },
    {
      title:"ServiceNow",
      desc:"Hiring skilled ServiceNow Programmers is now possible due to our Staff Augmentation",
      link:"StaffAugmentation/ServiceNow",
    },
  ]
  return (
    <div>
      <div className="Hero-section relative">
        <Image
          src={ApplicationServicesHero}
          loading="lazy"
          placeholder="blur"
        />
        <div class="absolute flex flex-col gap-4 bottom-1/2 translate-y-1/2 left-[20%] -translate-x-[20%] w-[50%]">
          <h3 class="text-size-bigTitle text-white font-bold">
            Staff Augmentation
          </h3>

          <p class="text-size-title2 text-white">
            Boosting Your Team's Capacity with Staff Augmentation
          </p>
        </div>
      </div>
      <div>
        <div class="md:grid md:grid-cols-12 gap-2 w-[80%] m-auto my-9 hidden">
          {/* first card  */}
          <Link href={"StaffAugmentation/EmbeddedDevOps"} class="col-span-5 row-span-2 relative rounded shadow-md hover:shadow-xl h-fit">
            <Image src={embeddedSystem} />
            <div class="absolute flex flex-col gap-2 text-center bottom-[17%] translate-y-[23%] px-4">
              <h3 class="grid-title text-feosBlack font-bold">
                Embedded DevOps
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph  text-textDarkGrey px-6">
                Your DevOps and Automation Implementation made easier with our
                DevOps Engineers
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 2nd card  */}
          <Link href={'StaffAugmentation/EmbeddedSystems'} class="rounded col-span-7 row-span-1 relative shadow-md hover:shadow-xl h-fit">
            <Image src={embeddedDevops} />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 right-1 w-[50%] ">
              <h3 class="grid-title text-feosBlack font-bold">
                Embedded Systems
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                We provide efficient and reliable control over hardware devices
                and sensors.
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 3rd card  */}
          <Link href={'StaffAugmentation/ServiceNow'} class="col-span-7 rounded relative shadow-md hover:shadow-xl h-fit ">
            <Image src={serviceNow} />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 left-6 w-[50%]">
              <h3 class="grid-title text-feosBlack font-bold">ServiceNow</h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Empower your IT operations with ServiceNow's industry-leading
                platform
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

export default StaffAugmentation;
