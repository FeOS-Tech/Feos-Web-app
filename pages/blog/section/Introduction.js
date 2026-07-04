import { harnessingLinux } from "@/src/helpers/data";
import React from "react";

const Introduction = ({ heading, arr }) => {
  return (
    <main>
      <div className="mt-3 xd:mt-6 mb-4 xd:mb-[50px] text-size-title font-bold">
        {heading}
      </div>
      <section className="space-y-6 xd:space-y-10">
        {arr?.map((item) => {
          return (
            <p key={item.content} className="text-size-title2">
              {item.content}
            </p>
          );
        })}
      </section>
    </main>
  );
};

export default Introduction;
