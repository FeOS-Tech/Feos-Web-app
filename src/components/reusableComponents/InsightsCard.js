import React from "react";

const InsightsCard = ({
  CardImage,
  title = "Embedded DevOps",
  detailedTitle = "5 Steps to take when doing DevOps implementation",
  description = "By following these five key steps, you can build a successful DevOps initiative that streamlines your software delivery process",
  resourcePerson,
  date,
}) => {
  return (
    <div className="group relative w-72 md:w-[250px] lg:w-96 mx-auto flex flex-col justify-start items-start rounded-lg bg-white outline outline-1 outline-slate-500 ">
     <div className="z-30">
     <div className="h-1/2 overflow-hidden rounded-t-lg">
        <img
          className="group-hover:scale-110 transform transition-all ease-in-out duration-300"
          src={CardImage}
        />
      </div>
      <div className="text-center">
        <h1 className="font-medium mt-3 p-2 text-sm md:text-base text-primary">
          {title}
        </h1>
        <div className="bg-slate-900 h-[1.5px] m-auto w-[95%]"></div>
        <h1 className="font-bold mt-4 p-2 px-16 text-sm md:text-base md:tracking-tighter">
          {detailedTitle}
        </h1>
        <p className="mx-2 my-3 pb-4 text-[#575756] text-[10px] md:text-xs font-normal">
          {description}
        </p>
      </div>
     </div>
      {/* <button className="p-2 my-3 mb-5 rounded-full border-primary border-2 border-solid w-32 text-sm group-hover:bg-primary group-hover:text-white">
        Know more
      </button> */}
      <div className="-z-10 absolute -bottom-[4px]  w-0 group-hover:w-[100%] h-[90px] bg-gradient-to-tr from-[#BE1622] to-[#E30613] rounded-b-lg transition-all transform duration-500 ease-in-out"></div>
    </div>
  );
};

export default InsightsCard;
