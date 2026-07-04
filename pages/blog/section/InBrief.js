import { harnessingLinux } from "@/src/helpers/data";
import React from "react";

const InBrief = ({ arr }) => {
  return (
    <main className="">
      <div className="text-size-title2 font-bold">
        {harnessingLinux.INSIGHTS_REPORT}
      </div>
      <div className="my-4 sm:mt-3 xd:mt-6 sm:mb-4 xd:mb-[50px] text-size-title font-bold">
        {harnessingLinux.IN_BRIEF}
      </div>
      <div className="space-y-3 xd:space-y-[36px]">
        {arr?.map((item, i) => {
          return (
            <div
              key={item.content}
              className="ml-4 xd:ml-[20px] text-size-title2 list-item"
            >
              {item.content}
            </div>
          );
        })}
      </div>
      <div className="w-full h-[3px] xd:h-[5px] mt-6 xd:mt-[50px] bg-[#787877]"></div>
    </main>
  );
};

export default InBrief;
