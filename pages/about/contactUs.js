import React from "react";
import Image from "next/image";
import ContactUsBG from "../../public/ConatctFormAssests/Contact Us@2x.png";
import ContactUsBGMobile from "../../public/ConatctFormAssests/Contact Us@3x.png";
import Button from "@/src/components/reusableComponents/Button";
import ContactUs from "@/src/components/ContactUs";

import { BsFillTelephoneFill } from "react-icons/bs"; //phone
import { GrMail } from "react-icons/gr"; //Mail
import { MdLocationOn } from "react-icons/md"; //Location
import Link from "next/link";

const contactUs = () => {
  let subtitle =
    "Any specific questions? Consult us to get your doubts cleared";

  const inquiries = [
    {
      name: "mobile",
      link: "",
      contact: "+91 72000 83467 / +91 98413 99055",
      icon: <BsFillTelephoneFill className="footerIcon text-white" />,
    },
    {
      name: "email",
      link: "",
      contact: "info@feostech.com",
      icon: <GrMail className="footerIcon text-white" />,
    },
    {
      name: "location",
      link: "",
      contact:
        "No: 5, Soundarrajan Nagar, 4th Street, Keelkattalai, Chennai – 600117. Tamil Nadu.",
      icon: <MdLocationOn className="footerIcon  text-white" />,
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <div className="relative flex justify-center">
        <Image
          className="hidden md:inline"
          src={ContactUsBG}
          loading="lazy"
          placeholder="blur"
          alt="Contact-US"
        />
        <Image
          className="md:hidden"
          src={ContactUsBGMobile}
          loading="lazy"
          placeholder="blur"
          alt="Contact-US"
        />
        <div className="absolute ml-6 xl:ml-28 p-1 xd:p-2 m-auto inset-0 flex flex-col items-start justify-center text-white md:text-feosBlack">
          <div className="text-2xl md:text-sm lg:text-3xl xd:text-5xl font-bold  mb-1 md:mb-4 xd:mb-6">
            Contact Us
          </div>
          <p className="text-[8px] md:text-xs lg:text-lg xd:text-2xl max-w-[212px] md:max-w-lg xd:max-w-[600px]  ">
            We appreciate your interest in FeOS Technologies. Please select from
            the options below.
          </p>
        </div>
      </div>
      {/* General Queries */}
      <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24">
        <div className="mx-auto p-2 lg:p-0 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-3 items-center lg:w-fit ">
          <div className="w-full mb-4 xd:mb-8 text-center xl:text-start  mx-auto font-bold text-2xl xd:text-4xl text-feosBlack md:col-span-3 ">
            General Inquiries
          </div>
          {inquiries?.map((items, i) => {
            // const width = i === 1 ? "w-full" : "w-full";
            return (
              <section
                key={i}
                className={`my-3 md:my-0 mx-8 md:mx-auto flex justify-start items-center max-w-full  md:max-w-xs xd:max-w-md gap-x-4`}
              >
                <div className="w-fit rounded-full bg-primary p-2">
                  {items.icon}
                </div>
                <div className="text-xs md:text-sm lg:text-base xd:text-lg">
                  {items.name === "mobile"
                    ? items.contact
                      .split(/[\/,]/)
                      .map((number, index) => (
                        <div key={index}>{number.trim()}</div>
                      ))
                    : items.contact}
                </div>
              </section>
            );
          })}
        </div>
      </section>
      {/* Contact us component */}
      <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24">
        <ContactUs title="" subtitle={subtitle} />
      </section>

      {/* Footer */}
      <section className="mt-8 md:mt-16 lg:mt-20 xd:mt-24 flex flex-col lg:flex-row justify-center items-center mx-auto gap-x-2 xl:gap-x-6 xd:gap-x-12">
        <div className="text-2xl md:text-lg xd:text-3xl text-feosBlack font-bold mx-10 md:mx-0  max-w-full md:max-w-md xd:max-w-xl  text-center md:text-start">
          If you would like to join our team, why wait? Apply now!
        </div>
        <div className="mt-6 md:mt-3 lg:mt-0">
          <Link href={`/careers/JoinUs`}>
          <button className="rounded-full shadow-2xl bg-gradient-to-r from-[#BE1622] to-[#E30613] text-size-button text-white py-3  px-12">
            Join Us
          </button>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default contactUs;
