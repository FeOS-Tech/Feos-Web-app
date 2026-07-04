import React from "react";
import Image from "next/image";

import ApplicationServices from "../../public/servicesImages/section/application@2x.png";
import StaffAugementation from "../../public/servicesImages/section/staff@2x.png";
import TechnologyConsulting from "../../public/servicesImages/section/techConsulting@2x.png";
import Training from "../../public/servicesImages/section/training@2x.png";
// import arrow from "../../public/arrow.svg";

//mobile
import ApplicationServicesMob from "../../public/servicesImages/MobileAssets/AS@2x.png";
import StaffAugementationMob from "../../public/servicesImages/MobileAssets/SA@2x.png";
import TechnologyConsultingMob from "../../public/servicesImages/MobileAssets/TC@2x.png";
import TrainingMob from "../../public/servicesImages/MobileAssets/TR@2x.png";

import Link from "next/link";

const Services = () => {
  const services = [
    {
      link: "/services/ApplicationServices",
      title: "Application Services",
      image: ApplicationServices,
      mobileImage : ApplicationServicesMob
    },
    {
      link: "/services/StaffAugmentation",
      title: "Staff Augmentation",
      image: StaffAugementation,
      mobileImage : StaffAugementationMob
    },
    {
      link: "/services/TechnologyConsulting",
      title: "Technology Consulting",
      image: TechnologyConsulting,
      mobileImage : TechnologyConsultingMob
    },
    {
      link: "/services/Training",
      title: "Training",
      image: Training,
      mobileImage : TrainingMob
    },
  ];

  return (
    <main>
      <header className="mx-auto my-8 md:my-12 lg:my-16 xd:my-24 2xs:w-[245px] md:w-full flex flex-col items-center justify-center">
        <div className="flex text-size-title text-feosBlack font-bold">
          Our Services
        </div>
        <div className="mt-2 2xl:mt-3 text-center text-xs xl:text-base  xd:text-xl text-textDarkGrey font-normal ">
          Technological Services that are class-leading and future ready for you
        </div>
      </header>
      <section className="grid lg:grid-cols-2 w-full lg:w-fit mx-auto gap-x-24 px-5 xs:px-8">
        {services.map((items, i) => {
          return (
            <Link key={i} href={items.link}>
              <div className="services-card-zoom">
                {/* <img
                src={items.image}
                alt={items.title}           
                className="services-card-zoom-image shadow-inner"
              />      */}
                <Image
                  src={items.image}
                  alt={items.title}
                  loading="lazy"
                  placeholder="blur"
                  className="services-card-zoom-image shadow-inner hidden md:block"
                  style={{ objectFit: "cover" }}
                />
                {/* mobile  */}
                <Image
                  src={items.mobileImage}
                  alt={items.title}
                  loading="lazy"
                  placeholder="blur"
                  className="services-card-zoom-image shadow-inner md:hidden block"
                  style={{ objectFit: "cover" }}
                />
                <div className="services-card-zoom-text">
                  <div className="text-size-title font-bold text-shadow">
                    {items.title}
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

export default Services;
