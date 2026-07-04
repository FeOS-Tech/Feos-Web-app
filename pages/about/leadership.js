import React from "react";
import Image from "next/image";
import LeadershipBG from "../../public/aboutUsImages/leadership/LD@2x.png";
import Button from "@/src/components/reusableComponents/Button";
import card1 from "../.././public/User.png";
import { BsFillBookmarkStarFill } from "react-icons/bs";
import { RiLinkedinFill } from "react-icons/ri";
import Link from "next/link";

const Leadership = () => {
  const ourLeaders = [
    {
      Name: "Mohamed bin Mohideen",
      Title: "Founder & CEO",
      Image: card1,
      skills: [
        "IT Strategist & Technical Delivery Lead",
        "People Builder and Leader",
        "Mixed experience in Service Delivery and Technical Program Management",
        "Built and managed Service Delivery Organization for top FinTech companies U.S",
        "23 years of Experience, worked in top MNCs like Amazon",
      ],
      socials: "/",
    },
    {
      Name: "Raashid Muhammed",
      Title: "Co-Founder & Technologist - Embedded Systems/IoT",
      Image: card1,
      skills: [
        "Full Stack Embedded Software Engineer",
        "Linux and Open-Source Enthusiast",
        "Corporate Training and Skill-Building Specialist",
        "12 years Industry Experience",
      ],
      socials: "https://www.linkedin.com/in/raashid-muhammed-3b380425/",
    },
  ];
  return (
    <main>
      {/* Hero Section */}
      <div className="relative flex justify-center">
        <Image
          src={LeadershipBG}
          loading="lazy"
          placeholder="blur"
          alt="leadership"
        />
        <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className="text-sm lg:text-3xl xd:text-5xl font-bold text-white mb-4 xd:mb-6">
            Leadership
          </div>
          <p className="text-xs lg:text-lg xd:text-2xl text-white ">
            Our executive leadership team has 23 years of experience in the
            field.
          </p>
        </div>
      </div>
      {/* Our Leaders */}

      <section className="my-8 md:my-16 lg:my-20 xd:my-24 mx-auto  2xs:max-w-[300px] max-w-sm md:max-w-lg lg:max-w-4xl xd:max-w-7xl space-y-8 md:space-y-16 lg:space-y-28 xd:space-y-36">
        <div className="text-size-title font-bold text-center lg:text-start">
          Our Leaders
        </div>
        {ourLeaders.map((leader, i) => (
          <main
            key={i}
            className="flex flex-col lg:flex-row lg:justify-between w-full"
          >
            <section className="flex flex-col lg:w-fit ">
              <div className="flex flex-col  lg:max-w-[240px] xd:max-w-xs text-center">
                <Image className="w-32 mx-auto" src={leader.Image} />
                <p className="text-base- xl:text-xl xd:text-3xl font-bold mt-4 mb-2 ">
                  {leader.Name}
                </p>
                <p className="text-base xd:text-lg  ">{leader.Title}</p>
                <p className="flex items-center justify-center text-base xd:text-lg  mt-2">
                  CONNECT VIA
                  <Link rel="noopener" href={leader.socials} target="_blank">
                    <span className="p-1 ml-2 w-fit flex items-center bg-primary rounded-full cursor-pointer">
                      <RiLinkedinFill className="footerIcon text-white " />
                    </span>
                  </Link>
                </p>
              </div>
            </section>
            <section className="flex mt-6 lg:mt-0 w-full lg:w-1/2 ">
              <ul
                className={`w-full  rounded-lg  text-feosBlack  ${
                  leader.Name === "Raashid Muhammed"
                    ? "space-y-8 xd:space-y-12"
                    : "space-y-6 xd:space-y-10"
                }`}
              >
                {leader.skills.map((skill, i) => {
                  return (
                    <li key={i} className="flex items-center">
                      <div className="flex w-fit items-center justify-center rounded-full bg-primary p-2 ">
                        <BsFillBookmarkStarFill className="text-white animate-wiggle tranform transition-all ease-in-out duration-1000" />
                      </div>
                      <div className="ml-4 truncate text-xs lg:text-sm xd:text-base ">
                        <p className="whitespace-normal break-words">{skill}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </main>
        ))}
      </section>

      {/* Footer */}
      <section className="mt-8 md:mt-16 lg:mt-28 xd:mt-32 flex flex-col lg:flex-row justify-center items-center mx-auto gap-x-6 xd:gap-x-5">
        <div className="text-sm lg:text-base xd:text-2xl text-feosBlack   max-w-xs md:max-w-2xl lg:max-w-3xl xd:max-w-7xl text-center md:text-start">
          If you would like to join our team of leaders or inquire about
          potential future opportunities, apply your resume to us. We are always
          interested in hearing from talented individuals who are passionate
          about IT and have a desire to work in a dynamic environment. Join us
          to reimagine your career!
        </div>
        <Link href={"/careers/JoinUs"}>
          <div className="mt-4 lg:mt-0">
            <Button text="Join Us" />
          </div>
        </Link>
      </section>
    </main>
  );
};

export default Leadership;
{
  /* This is fancy but need to work on CSS */
}
{
  /* <ol className="border-l-2 border-primary ">
                {leader.skills.map((skill, i) => (
                  <li key={i}>
                    <div className="md:flex">
                      <div className="-ml-[13px] flex h-[25px] w-[25px] items-center justify-center rounded-full bg-primary text-white p-1">
                        <BsFillBookmarkStarFill />
                      </div>
                      <div className="py-3 ml-6 flex-grow bg-red-300">
                        <p className=" text-sm text-textDarkGrey">{skill}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol> */
}
