import React from "react";
import Image from "next/image";
import Button from "@/src/components/reusableComponents/Button";

import ArticlesBG from "../../public/aboutUsImages/articles/AR@2x.png";
import ArticlesBGMobile from "../../public/aboutUsImages/articles/AR@3x.png";
import RobotBG from "../../public/aboutUsImages/articles/yellow-robot-@2x.png";

// ArticlesGrid
import EmbeddedSystems from "../../public/aboutUsImages/articles/articlesGrid/embedded-systems.png";
import ServiceNow from "../../public/aboutUsImages/articles/articlesGrid/service-now.png";
import VisualDesign from "../../public/aboutUsImages/articles/articlesGrid/visual-design.png";
import EmbeddedDevops from "../../public/aboutUsImages/articles/articlesGrid/embedded-devops.png";
import CloudMigartion from "../../public/aboutUsImages/articles/articlesGrid/cloud-migration.png";
import ProgramManagement from "../../public/aboutUsImages/articles/articlesGrid/program-management.png";
import Link from "next/link";

const Articles = () => {
  const latestArticles = [
    {
      link: "/",
      title: "Embedded Systems",
      subTitle: "Embedded Systems: The Future of IoT",
      description:
        "Explore how embedded systems are revolutionizing the Internet of Things (IoT) and transforming the way we interact with technology.",
      image: EmbeddedSystems,
    },
    {
      link: "/",
      title: "ServiceNow",
      subTitle: "Best Practices for Effective IT Service Management",
      description:
        "Look into best practices for maximizing the potential of ServiceNow for IT service management and optimizing business processes.",
      image: ServiceNow,
    },
    {
      link: "/",
      title: "Visual Design",
      subTitle: "The Importance of Visual Design in Business Branding",
      description:
        "Highlights the importance of graphic design in business branding and how it can impact a company's success.",
      image: VisualDesign,
    },
    {
      link: "/",
      title: "Embedded DevOps",
      subTitle: "Streamlining Development and Deployment Processes",
      description:
        "We delves into how FeOS's Embedded DevOps approach can streamline development and deployment processes, making them more efficient and effective.",
      image: EmbeddedDevops,
    },
    {
      link: "/",
      title: "Cloud Migration",
      subTitle: "The Future of Cloud Migration: Trends and Predictions",
      description:
        "Explore current trends and predictions for the future of cloud migration, including the rise of hybrid cloud solutions and the increased adoption of containerization.",
      image: CloudMigartion,
    },
    {
      link: "/",
      title: "Program Management",
      subTitle:
        "Building High-Performance Teams: Strategies and Best Practices",
      description:
        "We discuss strategies and best practices for building high-performance teams, including effective communication, collaboration, and leadership.",
      image: ProgramManagement,
    },
  ];

  const editorsPick = [
    {
      link: "/",
      title: "EDITOR'S PICK",
      subTitle: "The Impact of Embedded Systems on Industry 4.0",
      description:
        "This in-depth article examines the impact of embedded systems on Industry 4.0, including the benefits and challenges of implementing these systems in manufacturing, logistics, and other industries. The article also provides insights into how FeOS is helping clients leverage the power of embedded systems to drive innovation and improve efficiency in their operations.",
      image: RobotBG,
    },
  ];
  return (
    <main>
      {/* Hero Section */}
      <section className="relative flex justify-center">
        <Image
          className="hidden md:inline"
          src={ArticlesBG}
          loading="lazy"
          placeholder="blur"
          alt="leadership"
        />
        <Image
          className="md:hidden"
          src={ArticlesBGMobile}
          loading="lazy"
          placeholder="blur"
          alt="leadership"
        />
        <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className="text-2xl md:text-sm lg:text-3xl xd:text-5xl font-bold text-white mb-1 md:mb-4 xd:mb-6">
            Articles
          </div>
          <p className="text-[8px] md:text-xs lg:text-lg xd:text-2xl text-white max-w-[200px] md:max-w-[410px] xd:max-w-[540px]">
            From cloud, AI and data to the metaverse, this is the place where
            new ideas come alive.
          </p>
        </div>
      </section>
      {/* Editors Pick */}
      <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24 mx-auto max-w-screen-md xl:max-w-screen-lg xd:max-w-screen-2xl">
        {editorsPick.map((items, i) => {
          return (
            <Link key={i} href={items.link}>
              <div className=" w-fit grid xl:grid-cols-2 justify-center border border-gray-300 text-feosBlack rounded-[10px]">
                <aside className="w-full xl:max-w-md xl:w-fit p-4 m-auto flex flex-col space-y-4 xd:space-y-6">
                  <div className="w-fit">
                    <p className="font-semibold mb-2 xd:mb-3 text-xs lg:text-xl xd:text-2xl">
                      {" "}
                      {items.title}
                    </p>
                    <div className="bg-primary h-[2px] m-auto w-full"></div>
                  </div>
                  <div className="font-bold text-xs lg:text-xl xd:text-3xl">
                    {items.subTitle}
                  </div>
                  <div className="text-textDarkGrey text-sm xd:text-base">
                    {items.description}
                  </div>
                </aside>
                <aside className="group relative overflow-hidden">
                  <div className="overflow-hidden rounded-tr-[10px] rounded-br-[10px]">
                    <Image
                      src={items.image}
                      alt={items.title}
                      loading="lazy"
                      placeholder="blur"
                      className="w-full h-full group-hover:scale-110 transition-all duration-500 ease-in-out"
                    />
                  </div>
                  <button className="industries-knowMoreBtn absolute right-0 bottom-0 group-hover:scale-x-125 rounded-br-[10px]">
                    <img src="/Arrow@2x.png" className="w-5" alt="arrow" />
                  </button>
                </aside>
              </div>
            </Link>
          );
        })}
      </section>

      {/* Latest Articles */}
      <section className="flex flex-col mt-8 md:mt-16 lg:mt-20 xd:mt-24">
        <div className="mx-auto p-2 lg:p-0 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 items-center justify-center lg:w-fit gap-10  xd:gap-x-16">
          <div className="w-full mb-3 lg:mb-6 xd:mb-8 mx-auto font-bold text-2xl xd:text-4xl text-feosBlack md:col-span-2 xl:col-span-3">
            Latest Articles
          </div>
          {latestArticles.map((items, i) => {
            const padding = i === 0 ? "px-14" : "px-2";
            return (
              <div
                key={i}
                className="group relative flex flex-col max-w-[324px] xd:max-w-[440px] text-feosBlack border border-[#555554] shadow-lg cursor-pointer rounded-lg"
              >
                <div className="h-2/3 overflow-hidden rounded-t-lg">
                  <Image
                    src={items.image}
                    alt={items.title}
                    loading="lazy"
                    placeholder="blur"
                    className="group-hover:scale-110 transition-all duration-500 ease-in-out "
                  />
                </div>

                <div
                  className={`px-2 flex flex-col  items-center text-center w-fit h-52 xd:h-72 space-y-3 xd:space-y-4 rounded-b-lg`}
                >
                  <div className="flex items-center mt-3 text-sm xd:text-xl text-primary">
                    {items.title}
                  </div>
                  <div className="bg-[#555554] h-[2px] w-64 xd:w-96"></div>
                  <div className={`${padding} text-base xd:text-xl font-bold `}>
                    {items.subTitle}
                  </div>
                  <div className="px-3 text-xs xd:text-base">
                    {items.description}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      {/* Footer */}
      <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24 flex flex-col lg:flex-row justify-center items-center mx-auto gap-x-4">
        <div className="text-xs md:text-lg lg:text-lg xd:text-2xl text-feosBlack font-bold mx-10 md:mx-0 max-w-full md:max-w-xl xl:max-w-3xl xd:max-w-7xl text-start">
          Interested in learning more about how FeOS can help your business
          succeed? Contact us today to schedule a consultation.
        </div>
        <div className="mt-3 lg:mt-0">
          <Link href={"/about/contactUs"}>
            <Button text="Contact Us" />
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Articles;
