import React from "react";
import Image from "next/image";
import { harnessingLinux, insights } from "@/src/helpers/data";

const ExploreMoreTopics = ({ category, article_slug_with_dashes }) => {
  // const EmbeddedSystemsInsights = "EmbeddedSystemsInsights";
  const the_slug = category?.replace(/([a-z0-9])([A-Z])/g, "$1 $2");

  return (
    <main className="mt-[50px] lg:mt-0 h-full">
      <div className="text-base md:text-size-title2 font-bold flex items-center justify-center lg:justify-start">
        {harnessingLinux.EXPLORE_MORE_TOPICS}
      </div>
      <main className="mt-7 xd:mt-[35px] space-y-5 lg:space-y-0">
        {insights
          ?.filter((item) => item.title.includes(the_slug))
          ?.map((item, i) =>
            item.articles?.map((subitem, i) => {
              if (
                subitem.title.toLowerCase() ===
                article_slug_with_dashes.toLowerCase().split("-").join(" ")
              ) {
                return null;
              } else {
                return (
                  <section
                    key={subitem.title}
                    className="w-full p-3 xd:p-6 bg-white lg:even:bg-footerBg flex items-center justify-center border-x border-y lg:border-y-0 lg:first:border-t lg:even:border-y lg:last:border-t-0 last:border-b border-textDarkGrey"
                    // border-x first:border-t even:border-y last:border-t-0 last:border-b border-textDarkGrey
                  >
                    <Image
                      src={subitem.image}
                      alt={"alt"}
                      className="w-20 xd:w-32 h-20 xd:h-32 rounded-md"
                      // fill={false}
                      style={{ objectFit: "cover" }}
                    />
                    <div className="ml-5 xd:ml-12 flex-grow">
                      <div className="pb-1 w-fit text-size-button text-primary font-normal border-b border-textDarkGrey">
                        Embedded Systems
                      </div>
                      <div className="mt-2 text-size-card font-bold text-[#1E1E1C]">
                        {subitem?.title}
                      </div>
                    </div>
                  </section>
                );
              }
            })
          )}
      </main>
    </main>
  );
};

export default ExploreMoreTopics;
