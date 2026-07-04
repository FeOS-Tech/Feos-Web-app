import React from "react";

function NewsRoomCard({ link, title, description, date }) {
  return (
    <div className="bg-footerBg relative flex flex-col max-w-[600px] md:h-[500px] 2xl:max-w-[650px] xd:max-w-[756px] 2xl:h-[480px] xd:h-[575px] pt-6 md:py-8 xd:py-12 outline-none outline-2 outline-primary outline-offset-[-2px] rounded-lg px-6 md:px-12">
      <h1 className="h-[40%] text-center md:text-left font-bold text-base md:text-size-title">{title}</h1>
      <p className="mt-4 h-[60%] text-xs md:text-size-title2 ">{description}</p>
      <span className="text-[8px] my-5 md:text-size-title2 font-bold">{date}</span>
      <button className="industries-knowMoreBtn absolute right-[0px] bottom-0 rounded-br-md">
        <img src="/Arrow.png" className="w-4 md:w-6" alt="arrow" />
      </button>
    </div>
  );
}

export default NewsRoomCard;
