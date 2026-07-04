import React from "react";
import Image from "next/image";
import ApplicationServicesHero from "../../public/servicesImages/applicationServiceGrid/App Services@2x.png";
// Grids
import cloudComputing from "../../public/servicesImages/applicationServiceGrid/GridImages/Cloud Computing@2x.png";
import cloudMigration from "../../public/servicesImages/applicationServiceGrid/GridImages/CM@2x.png";
import embeddedDevops from "../../public/servicesImages/applicationServiceGrid/GridImages/Embedded DevOps@2x.png";
import embeddedSystem from "../../public/servicesImages/applicationServiceGrid/GridImages/Embedded Systems@2x.png";
import serviceNow from "../../public/servicesImages/applicationServiceGrid/GridImages/ServiceNow@2x.png";
import Link from "next/link";

function ApplicationServices() {
  let data = [
    {
      title: "Cloud Computing",
      desc: "Utilize powerful computing resources and software applications with the help of Cloud",
      link: "ApplicationServices/CloudComputing",
    },
    {
      title: "Cloud Migration",
      desc: "From on-premise infrastructure to cloud-based services for increased scalability & flexibility",
      link: "ApplicationServices/CloudMigration",
    },
    {
      title: "Embedded Systems",
      desc: "We provide efficient and reliable control over hardware devices and sensors.",
      link: "ApplicationServices/EmbeddedSystems",
    },
    {
      title: "Embedded DevOps",
      desc: "Your DevOps and Automation Implementation made easier with our DevOps Engineers",
      link: "ApplicationServices/EmbeddedDevOps",
    },
    {
      title: "ServiceNow",
      desc: "Empower your IT operations with ServiceNow's industry-leading platform",
      link: "ApplicationServices/ServiceNow",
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
          <h3 class="text-size-bigTitle text-white font-bold">
            Application Services
          </h3>

          <p class="text-size-title2 text-white">
            Streamline Your Business with Our Expert Application Services
          </p>
        </div>
      </div>
      <div>
        <div class="md:grid md:grid-cols-3 gap-2 w-[80%] m-auto my-9 hidden">
          {/* first card  */}
          <Link
            href={"ApplicationServices/CloudComputing"}
            class="col-span-2 rounded shadow-md hover:shadow-xl h-fit relative"
          >
            <Image src={cloudComputing} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 right-1 w-[50%]">
              <h3 class="grid-title text-feosBlack font-bold">
                Cloud Computing
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                Utilize powerful computing resources and software applications
                with the help of Cloud
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 2nd card  */}
          <Link
            href={"ApplicationServices/CloudMigration"}
            class="row-span-2 rounded-md shadow-md hover:shadow-xl h-fit relative overflow-hidden"
          >
            <Image src={cloudMigration} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/4 translate-y-1/4 px-10">
              <h3 class="grid-title text-feosBlack font-bold">
                Cloud Migration
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-center text-textDarkGrey">
                From on-premise infrastructure to cloud-based services for
                increased scalability & flexibility
              </p>
            </div>
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          {/* 3 rd Card */}
          <Link
            Link
            href={"ApplicationServices/EmbeddedDevOps"}
            class="row-span-2 relative rounded shadow-md hover:shadow-xl w-[80%] h-fit"
          >
            <Image src={embeddedDevops} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 text-center bottom-1/4 translate-y-1/4 px-4">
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
          {/* 4 th card  */}
          <Link
            Link
            href={"ApplicationServices/EmbeddedSystems"}
            class="rounded relative shadow-md hover:shadow-xl -ml-[20%] w-[120%] h-fit"
          >
            <Image src={embeddedSystem} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 left-1 w-[70%] xl:w-[60%]">
              <h3 class="grid-title text-feosBlack font-bold">
                Embedded Systems
              </h3>
              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
              <p class=" grid-paragraph text-textDarkGrey">
                We provide efficient and reliable control over hardware devices
                and sensors.
              </p>
            </div>{" "}
            <button className="industries-knowMoreBtn absolute right-0 bottom-0 rounded-br-md">
              <img src="/Arrow.png" className="w-5" alt="arrow" />
            </button>
          </Link>
          <Link
            Link
            href={"ApplicationServices/ServiceNow"}
            class="col-span-2 rounded relative shadow-md hover:shadow-xl h-fit w-[110%] -ml-[10%]"
          >
            <Image src={serviceNow} loading="lazy" placeholder="blur" />
            <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 right-1 w-[50%]">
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

export default ApplicationServices;
