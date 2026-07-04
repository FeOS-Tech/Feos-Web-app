import Image from "next/image";
import React from "react";
import { harnessingLinux } from "@/src/helpers/data";

const AboutTheAuthor = ({ author }) => {
  const myGradient = `linear-gradient(to right, ${author?.gradient_1}, ${author?.gradient_3})`;
  // const myGradient = `linear-gradient(to right, ${author?.gradient_1}, ${author?.gradient_2}, ${author?.gradient_3})`;

  return (
    <main className="mx-24 2xl:mx-28 3xl:mx-32 xd:mx-[86px] border border-textDarkGrey rounded-[10px] shadow-lg">
      <section className="space-y-[16px] xd:space-y-[25px] py-5 xd:py-[25px] px-8 xd:px-[83px] flex flex-col items-center justify-center">
        <div className="text-size-title2 font-bold">
          {harnessingLinux.ABOUT_THE_AUTHOR}
        </div>
        <Image
          src={author?.img}
          alt={"alt"}
          className="w-[80px] xd:w-[106px] h-[80px] xd:h-[106px] rounded-full"
          style={{ objectFit: "cover" }}
        />
        <div className="flex flex-col items-center justify-center">
          <div className="text-size-title2 font-bold">{author?.name}</div>
          <div className="text-size-button text-primary">{author?.title}</div>
        </div>
      </section>
      <section
        style={{
          background: myGradient,
          color: author?.description_TextColor,
        }}
        className={`py-4 xd:py[25px] px-7 xd:px-[41px] text-size-button text-center rounded-b-[10px]`}
      >
        {author?.description}
      </section>
    </main>
  );
};

export default AboutTheAuthor;
