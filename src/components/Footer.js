import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaFacebookF, FaTwitter } from "react-icons/fa";
import { FiInstagram } from "react-icons/fi";
import { RiLinkedinFill } from "react-icons/ri";
import Logo from "../../public/imageAssets/Logo.svg";
import { socialIcons } from "../helpers/data";

// Menus
const footerMenus = [
  { name: "Insights", link: "/insights" },
  { name: "Services", link: "/services" },
  { name: "Industries", link: "/industries" },
  { name: "Careers", link: "/careers" },
  { name: "About FeOS", link: "/about" },
];
// Icons
const footerIcon = [
  {
    iconName: "Facebook",
    icon: <FaFacebookF className="footerIcon" />,
    link: "https://feos.vercel.app/",
  },
  {
    iconName: "Twitter",
    icon: <FaTwitter className="footerIcon" />,
    link: "https://feos.vercel.app/",
  },
  {
    iconName: "Instagram",
    icon: <FiInstagram className="footerIcon" />,
    link: "https://www.instagram.com/feostech/",
  },
  {
    iconName: "LinkedIn",
    icon: <RiLinkedinFill className="footerIcon" />,
    link: "https://www.linkedin.com/company/feos-technologies/",
  },
];

// Policies

const policy = [
  {
    name: "Our Culture",
    link: "/careers/Culture",
  },
  {
    name: "Our Services",
    link: "/services",
  },
  {
    name: "Join Us",
    link: "/careers/JoinUs",
  },
  {
    name: "Privacy Policy",
    link: "/privacy-policy",
  },
  {
    name: "Terms and Conditions",
    link: "/terms-and-conditions",
  },
];
const Footer = () => {
  return (
    <main className="pt-5 lg:pt-10 xd:pt-14 bg-footerBg">
      <section className="navbar_padding_x_axis pb-0 lg:pb-12 xd:pb-16 lg:flex lg:justify-between lg:items-center ">
        {/* {Menus} */}
        <section className="flex flex-wrap lg:flex-nowrap justify-center items-center lg:justify-start gap-x-[52px] lg:gap-x-[44px] 3xl:gap-x-[56px] ">
          {footerMenus.map((menu, i) => (
            <Link href={menu?.link} key={i}>
              <div className="mb-2 lg:mb-0 text-[#575756] font-normal bg-yellow-40  whitespace-pre">
                <span className="text-size-paragraph">{menu?.name}</span>
              </div>
            </Link>
          ))}
        </section>
        {/* {Icons} */}
        <section
          className="mx-auto lg:mx-0 pt-6 lg:pt-0 pb-[40px] lg:pb-0 w-fit flex justify-center navbar_padding_x_axis items-center border-t-[1.5px] border-t-[#575756]
       2xs:gap-x-[54px] sm:gap-x-[35px] lg:gap-x-10 xd:gap-x-14 md:border-none "
        >
          {footerIcon.map((icon, i) => (
            <div key={i} className="">
              <a
                href={icon?.link}
                target={"_blank"}
                key={icon.iconName}
                className=""
              >
                <div className="">{icon.icon}</div>
              </a>
            </div>
          ))}
        </section>
      </section>
      {/* Policies */}
      <section className="flex items-center justify-between  navbar_padding_x_axis pb-3 md:pb-6 lg:pb-10 xd:pb-12 ">
        <div className="flex flex-col gap-y-0.5 lg:gap-y-1.5">
          <Image className="w-16 lg:w-20 xd:w-24" src={Logo} alt="logo" />
          {/* <p className="text-feosBlack text-[7px] md:text-[14px] font-medium">
            Technologies <span className="lg:hidden">Pvt. Ltd</span>
          </p> */}
          <section className="lg:flex gap-x-6">
            <div className="text-feosBlack text-[7px] md:text-[14px] font-medium">
              Technologies <span className="lg:hidden">Pvt. Ltd</span>
            </div>
            <section className="hidden lg:flex items-center navbar_padding_x_axis text-xs xd:text-[14px] font-normal text-[#575756]">
              <p>© 2023 FeOS Technologies. All rights reserved</p>
            </section>
          </section>
        </div>
        <div className="flex flex-col gap-y-[5px] text-size-paragraph items-end text-[#575756] font-normal">
          {policy.map((items, i) => (
            <Link href={items?.link} key={i}>
              <p>{items?.name}</p>
            </Link>
          ))}
        </div>
      </section>
      {/* End */}
      <section className="lg:hidden py-5 text-[9px] flex font-normal text-[#575756]">
        <p>© 2023 FeOS Technologies Pvt. Ltd. All rights reserved</p>
      </section>
    </main>
  );
};

export default Footer;
