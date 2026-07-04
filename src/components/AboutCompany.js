import React, { useEffect, useRef, useState } from "react";
import Button from "./reusableComponents/Button";
import Link from "next/link";

const AboutCompany = () => {
  const myRef = useRef();

  const [myElementIsVisible, updateMyElementIsVisible] = useState();

  useEffect(() => {
    // console.log("myRef", myRef.current);
    const observer = new IntersectionObserver((entries, observer) => {
      const entry = entries[0];
      // console.log("entry", entry);
      // console.log("entry.isIntersecting", entry.isIntersecting);
      setTimeout(() => {
        updateMyElementIsVisible(entry.isIntersecting);
      }, 100);
    });
    observer.observe(myRef.current);
  }, []);

  return (
    <div
      ref={myRef}
      className={`max-w-full p-2 m-auto home-tb-margin transition-all duration-500 ease-in-out transform md:px-2 mt-7 ${
        myElementIsVisible ? "aboutBg !max-w-3xl" : ""
      } md:bg-white`}
    >
      <div className="relative flex flex-col items-center justify-center bg-white">
        <h1 className="text-primary text-size-title2 font-medium tracking-[4px] -mt-3">
          WHO ARE WE?
        </h1>
        <h2 className="font-semibold text-size-title text-feosBlack">
          About Our Company
        </h2>
        <div className="max-w-2xl p-3 m-5 bg-opacity-50 rounded-3xl">
          <p className="text-size-paragraph text-center">
            FeOS Technologies is a technology company in IT Consultation,
            Software Development and Training. We specialize in the the field of
            Embedded Systems, Embedded DevOps, ServiceNow, Visual Design, MERN
            Stack, Cloud Computing, Cloud MigrationProgram Management and
            Service Delivery.
          </p>
        </div>
        <Link href={'/about'} className="-mb-1">
          <Button text="Know more about us" />
        </Link>
      </div>
    </div>
  );
};

export default AboutCompany;
