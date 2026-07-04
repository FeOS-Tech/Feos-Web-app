import { socialIcons } from "@/src/helpers/data";
import React from "react";

const SocialIcons = () => {
  return (
    <section className="mt-8 xd:mt-14 py-[10px] md:py-3 xd:py-[18px] px-4 md:px-8 xd:px-12 w-full bg-[#787877] flex items-center justify-start rounded-md">
      <div className="w-max mr-4 lg:mr-6 text-size-title2 text-footerBg font-bold">
        SHARE
      </div>
      <section className="flex flex-grow items-center justify-evenly">
        {socialIcons.map((item, i) => {
          return (
            <a href={item.link} target={"_blank"} key={item.name}>
              <div className="iconCon bg-primary p-1.5 md:p-[10px] rounded-full">
                {item.icon}
              </div>
            </a>
          );
        })}
      </section>
    </section>
  );
};

export default SocialIcons;
