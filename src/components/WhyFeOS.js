import Image from "next/image";
import React from "react";
import GridImage1 from "../../public/GridImages/Image1-2x.png";
import GridImage2 from "../../public/GridImages/Image2@2x.png";
import GridImage3 from "../../public/GridImages/Image3@2x.png";
import GridImage4 from "../../public/GridImages/Image4@2x.png";

const WhyFeOS = () => {
  const gridArray = [
    {
      image: GridImage1,
      description: "Skillful & Experienced IT professional Company",
    },
    {
      image: GridImage2,
      description: "Efficient and Productive in Leading Technologies",
    },
    {
      image: GridImage3,
      description: "Deep Understanding of the different Technologies",
    },
    {
      image: GridImage4,
      description: "Staying ahead of the Trends in emerging Technologies",
    },
  ];
  return (
    <div className="flex flex-col items-center justify-center home-tb-margin">
      <div className="flex items-center justify-center w-full py-2 h-20 tracking-widest font-extralight text-size-title2 feos-animation text-textWhite">
        Why FeOS?
      </div>
      <h1 className="my-5 font-bold tracking-wide text-center text-size-title text-feosBlack md:my-14 md:tracking-normal">
        We are very different
        <br />
        from your average Company
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 ">
        {gridArray.map((item) => (
          <div className="w-[125px] 2xs:w-[158px] md:w-48 md:h-48 xl:w-60 xl:h-60 xd:w-[316px] xd:h-[316px] mx-1 my-3 md:mx-3">
            <div>
              {/* <div> */}
              <Image
                className="rounded-lg"
                loading="lazy"
                placeholder="blur"
                src={item.image}
              />
            </div>
            <p className="text-center text-black w-full mt-2 md:mt-4 text-xs md:text-size-paragraph xd:text-xl md:text-textDarkGrey">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhyFeOS;
