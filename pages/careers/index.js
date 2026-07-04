import Button from "@/src/components/reusableComponents/Button";
import JobCard from "@/src/components/reusableComponents/jobCard";
import React, { useEffect, useState } from "react";
// import img1 from "../../public/CareersAssets/three-dark-skinned-guy-chatting-laptop-sitting-sideways-desk-studio-black-background@2x.png";
import card1 from "../../public/CareersAssets/three-dark-skinned-guy-chatting-laptop-sitting-sideways-desk-studio-black-background@2x.png";
import card1Mobile from "../../public/CareersAssets/three-dark-skinned-guy-chatting-laptop-sitting-sideways-desk-studio-black-mobile.png";
import card2 from "../../public/CareersAssets/programer-coding-laptop-sitting-down-desk-with-computer-screens-parsing-code-software-agency-software-developer-compiling-algorithms-with-cloud-progra@2x.png";
import card2Mobile from "../../public/CareersAssets/programer-coding-laptop-sitting-down-desk-with-computer-screens-parsing-code-software-agency-software-developer-compiling-algorithms-with-mobile.png";
import Image from "next/image";
import JobgridComponent from "@/src/components/reusableComponents/JobgridComponent";
import Link from "next/link";
function index() {
  // let careerArrayLocal = [
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "ServiceNow Architect",
  //     sector: "Technology",
  //     applyLink: "/",
  //   },
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "UI/UX Designer - Entry Level",
  //     sector: "Technology",
  //     applyLink: "/",
  //   },
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "Digital Marketing Specialist",
  //     sector: "Technology",
  //     applyLink: "/",
  //   },
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "MERN Stack Developer",
  //     sector: "Technology",
  //     applyLink: "/",
  //   },
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "Cloud Engineer - Specialist",
  //     sector: "Technology",
  //     applyLink: "/",
  //   },
  //   {
  //     country: "India",
  //     state: "Chennai",
  //     jobTitle: "Talent Recruiting Specialist",
  //     sector: "Operations",
  //     applyLink: "/",
  //   },
  // ];

  //cards
  let cardsArrar = [
    {
      Image: card1,
      MobileImage: card1Mobile,
      title: "Our People",
      description: "Meet the Team: The People Behind our Company",
      link: "/careers/OurPeople",
    },
    {
      Image: card2,
      MobileImage: card2Mobile,
      title: "Our Culture",
      description:
        "Cultivating a Vibrant Workplace: Exploring the Culture of Our Company",
      link: "/careers/Culture",
    },
  ];

  return (
    <div className="">
      <div className="mt-12 mb-10 md:mt-24 md:mb-20 text-center">
        <h1 className="text-size-title font-bold mb-2 md:mb-5">Our Careers</h1>
        <p className="text-size-title2 px-16 text-[#575756]">
          Join Our Innovative Team: Explore Careers at FeOS Technologies
        </p>
      </div>

      {/* cards section  */}
      <JobgridComponent />

      <Link
        href={"/careers/JoinUs"}
        className="flex items-center justify-center "
      >
        <Button text="Explore more Jobs" />
      </Link>

      {/* cards  */}
      {cardsArrar.map((item, index) => (

        <Link href={item.link} key={index}>
          <main
            // href={item.link}
            key={index}
            className="group my-16 relative m-auto max-w-[330px] md:max-w-4xl xl:max-w-5xl xd:max-w-7xl border border-feosBlack rounded-[10px] shadow-xl overflow-hidden"
          >
            <main
              className={`z-50 flex flex-col-reverse ${

                index % 2 === 0 ? `md:flex-row` : `md:flex-row-reverse`
              }`}
            >
              <section className="w-full md:w-[50%] z-30 bg-white py-5 md:py-0 md:px-6 lg:px-12 xd:px-20 flex flex-col items-center md:items-start justify-center md:space-y-5">
                <div className="text-size-bigTitle font-bold">{item.title}</div>
                <div className="text-size-button md:pr-40">
                  {item.description}
                </div>
              </section>
              <section className="w-full md:w-[50%] z-20 md:h-80 xd:h-96">

                <Image
                  src={item.Image}
                  // alt={subitem.title}
                  className="hidden md:block w-full h-full bg-contain bg-center transition transform duration-500 ease-in-out group-hover:scale-110"
                  objectFit="cover" // how the image should be resized to fit the container
                  objectPosition="center" // the position of the image within the container
                  priority={true} // whether to prioritize loading of this image
                  loading="eager" // how the image should be loaded
                />
                <Image
                  src={item.MobileImage}
                  // alt={subitem.title}
                  className="md:hidden w-full bg-contain bg-center transition transform duration-500 ease-in-out group-hover:scale-110"
                  objectFit="cover" // how the image should be resized to fit the container
                  objectPosition="center" // the position of the image within the container
                  priority={true} // whether to prioritize loading of this image
                  loading="eager" // how the image should be loaded
                />
              </section>
            </main>
            {/* progressBar like line */}
            <div className="z-30 absolute bottom-0 w-0 group-hover:w-full h-1 bg-gradient-to-tr from-[#BE1622] to-[#E30613] rounded-[10px] transition-all transform duration-500 ease-in-out"></div>

          </main>
        </Link>
      ))}
    </div>
  );
}

export default index;
