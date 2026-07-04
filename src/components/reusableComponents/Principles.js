import Image from "next/image";
import React from "react";

function Principles({heading, paragraph, image}) {
  return (
    <div className="w-full flex flex-col-reverse md:flex-row items-center justify-center ">
      <div className="mx-5 md:mx-0 md:w-[60%] flex-grow xd:pt-5">
        <p className="text-base md:text-size-title text-center md:text-start font-extrabold">
          {heading}
        </p>
        <p className="mt-10 md:mt-0 text-sm md:text-size-title2 md:pt-6 leading-tight xd:leading-8">
          {paragraph}
        </p>
      </div>
      <div className="py-8 md:ml-28 xd:ml-40">
        <Image
          className=" w-24 md:w-72 xd:w-[360px]"
          src={image}
          alt="hello"
          loading="lazy"
          placeholder="blur"
        />
      </div>
    </div>
  );
}

export default Principles;
