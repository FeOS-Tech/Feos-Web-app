import Image from "next/image";
import React from "react";
import CardImageDefault from "../../../public/imageAssets/Card1.png";

const Card = ({
  title = "Application Services",
  description = "Your DevOps and Automation Implementation made easier with our DevOps Engineers",
  CardImage = CardImageDefault,
  showLine = true,
  secondTitle = "ServiceNow"
}) => {
  return (

  <div>
      <div className="flex flex-col relative items-start justify-start m-auto rounded-lg shadow-md lg:w-[450px] md:w-[360px] xd:w-[550px] group w-60 2xs:w-72 bg-white outline outline-1 outline-slate-500 md:hover:shadow-xl ">
      <div className="overflow-hidden rounded-t-lg md:h-[280px] xd:h-[350px]">
        <Image loading="lazy" placeholder="blur"
          className="transition-all duration-300 ease-in-out transform group-hover:scale-110 "
          src={CardImage}
        />
      </div>
      <div>
        <h1 className="py-3 pl-3 text-primary text-size-title2">{title}</h1>
        {showLine && (
          <div className="bg-slate-900 h-[1.5px] m-auto w-[95%]"></div>
        )}
        <h1 className="py-3 mt-4 pl-3 text-feosBlack font-semibold text-size-title">{secondTitle}</h1>
        <p className="mx-3 mt-3 my-5 font-medium text-size-card text-textGrey">
          {description}
        </p>
      </div>
      {/* <button className="w-32 p-2 my-5 border-2 border-solid rounded-full md:w-36 xd:w-56 text-size-card border-primary group-hover:bg-primary group-hover:text-white">
        Learn more
      </button> */}
        <div className="-z-10 absolute -bottom-[4px]  w-0 group-hover:w-[100%] h-[90px] bg-gradient-to-tr from-[#BE1622] to-[#E30613] rounded-b-lg transition-all transform duration-500 ease-in-out"></div>
                  
    </div>
  </div>
  );
};

export default Card;
