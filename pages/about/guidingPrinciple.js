import Image from "next/image";
import React from "react";
import guidedPrincipleHero from "../../public/guidedPrinciples/GP@2x.png";
import guidedPrincipleHeroMobile from "../../public/guidedPrinciples/GP@3x.png";
import customerObsessionImg from "../../public/guidedPrinciples/Customer@2x.png";
import inovationImg from "../../public/guidedPrinciples/Innovation@2x.png";
import operationalImg from "../../public/guidedPrinciples/Operational@2x.png";
import ownershipImg from "../../public/guidedPrinciples/Ownership@2x.png";
import trustImg from "../../public/guidedPrinciples/Trust@2x.png";
import Principles from "@/src/components/reusableComponents/Principles";

function GuidingPrinciple() {
  const principleArr = [
    {
      heading: "Customer Obsession",
      paragraph:
        "We are obsessed with our customers. We understand that our success depends on our ability to meet their needs and exceed their expectations. That's why we listen carefully to their feedback and work closely with them to understand their goals and objectives. We are committed to delivering exceptional customer experiences at every stage of the engagement, from the initial consultation to ongoing support and maintenance. Our goal is to build long-term relationships with our customers by providing them with innovative solutions and unparalleled service.",
      image: customerObsessionImg,
    },
    {
      heading: "Build Trust",
      paragraph:
        "Trust is the foundation of any successful relationship, and at FeOS, we understand that building and maintaining trust with our clients is critical to our success. We are committed to earning the trust of our customers by consistently delivering on our promises and exceeding their expectations. We believe in open and transparent communication, and we work closely with our clients to ensure that they are always informed about the status of their projects. We also believe in being accountable for our actions and taking responsibility for any mistakes or issues that arise. By building trust with our clients, we are able to create lasting partnerships that benefit everyone involved.",
      image: trustImg,
    },
    {
      heading: "Ownership",
      paragraph:
        "We believe in taking ownership of our work. We encourage our employees to take initiative, be proactive, and take responsibility for their actions. We believe that by taking ownership of our work, we are able to deliver better results and provide our customers with better service. We also believe in empowering our employees to make decisions and take action when needed. By giving them the tools and resources they need to succeed, we are able to create a culture of ownership and accountability that benefits everyone involved.",
      image: ownershipImg,
    },
    {
      heading: "Innovation on behalf of Customer",
      paragraph:
        "We believe that by continuously innovating and finding new and better ways to serve our clients, we can help them achieve their goals and stay ahead of the competition. We are always looking for new technologies and best practices to incorporate into our work, and we encourage our employees to think creatively and challenge the status quo. By embracing innovation, we are able to provide our customers with cutting-edge solutions that drive their success.",
      image: inovationImg,
    },
    {
      heading: "Operational Excellence",
      paragraph:
        "We are committed to delivering the highest levels of efficiency and effectiveness in everything we do. We believe in setting high standards for ourselves and continually striving to improve our processes and workflows. We also believe in measuring our performance and using data to drive our decision-making. By focusing on operational excellence, we are able to deliver better results for our clients, improve our own performance, and create a culture of continuous improvement within our organization.",
      image: operationalImg,
    },
  ];
  return (
    <div>
      <div className="Hero-section relative">
        <Image
          className="hidden md:inline"
          src={guidedPrincipleHero}
          alt="hello"
          loading="lazy"
          placeholder="blur"
        />
        <Image
          className="md:hidden"
          src={guidedPrincipleHeroMobile}
          alt="hello"
          loading="lazy"
          placeholder="blur"
        />
        <div className="absolute navbar_padding_x_axis xd:p-2 m-auto inset-0 flex flex-col items-start justify-center">
          <div className=" text-2xl md:text-sm  lg:text-3xl xd:text-5xl font-bold text-white md:mb-4 xd:mb-6">
          Our Guiding Principles
          </div>
          <p className="mt-2 md:mt-0 text-[8px] md:text-base lg:text-lg xd:text-2xl text-white xd:max-w-[600px]">
          Principles that shape our culture and drive our success.
          </p>
        </div>
        {/* <div class="absolute flex flex-col gap-4 bottom-1/2 translate-y-1/2 left-[20%] -translate-x-[20%] w-[50%] ">
          <h3 class="text-size-bigTitle text-white font-bold">
            Our Guiding Principles
          </h3>
          <p class="text-size-title2 text-white">
            Principles that shape our culture and drive our success.
          </p>
        </div> */}
      </div>
      <div className="text-sm md:text-size-title2 navbar_padding_x_axis mt-10 md:mt-24">
        <p className="mx-5 md:mx-0 md:mr-40 md:mb-10 xd:mb-20 leading-tight md:leading-normal">
          At FeOS Technologies, we are guided by five core principles that shape
          our culture, drive our decision-making, and help us achieve our goals.
          These principles are the foundation of our business, and they reflect
          our commitment to providing exceptional service to our customers,
          building long-term partnerships based on trust, and continuously
          striving for excellence. In this page, we will introduce you to our
          guiding principles and explain how they inform our approach to every
          project and engagement we undertake.
        </p>
        <main className="md:space-y-10 xd:space-y-20">
          {principleArr.map((item, i) => {
            return (
              <Principles
                heading={item.heading}
                paragraph={item.paragraph}
                image={item.image}
              />
            );
          })}
        </main>
      </div>
    </div>
  );
}

export default GuidingPrinciple;
