import React from "react";

const AdvOfEmbeddedSys = ({ arr }) => {
  return (
    <main className="">
      <div className="mt-3 xd:mt-6 mb-4 xd:mb-[50px] text-size-title font-bold">
        Advantages of Embedded Linux
      </div>
      <section className="text-size-title2 space-y-6 xd:space-y-10">
        {arr?.map((item) => {
          return (
            <p key={item.content}>
              <span className="font-bold">{item.bold_word}</span>
              {item?.content}
            </p>
          );
        })}
      </section>
    </main>
  );
};

export default AdvOfEmbeddedSys;
