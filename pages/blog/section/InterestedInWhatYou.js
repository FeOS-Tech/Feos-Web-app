import React from "react";
import Traininig_EmbeddedSystems from "../../../public/blogImages/top@2x.png";
import ApplicationServices_EmbeddedSystems from "../../../public/blogImages/motherboard-circuit-technology-remixed-media@2x.png";
import Image from "next/image";

export const interestedIn = [
  {
    category: "Training",
    title: "Embedded Systems",
    image: Traininig_EmbeddedSystems,
    description:
      "Train with our Experienced Specialists in Embedded Systems Technology",
  },
  {
    category: "Application Services",
    title: "Embedded Systems",
    image: ApplicationServices_EmbeddedSystems,
    description:
      "We provide efficient and reliable control over hardware devices and sensors.",
  },
];

const InterestedInWhatYou = () => {
  return (
    <main className="px-4 sm:px-6 lg:px-0s py-6 lg:py-0 lg:pt-8 xd:pt-12 lg:pb-14 xd:pb-[106px] w-full h-full bg-footerBg">
      <div className="pb-8 xd:pb-12 text-size-title font-bold text-center">
        Interested in what you read, Check out
        <br className="hidden sm:inline-flex" /> some of our Embedded Systems
        Services
      </div>
      <main className="w-full h-full flex flex-col md:flex-row items-center justify-center space-y-9 md:space-y-0 md:space-x-10 xd:space-x-[72px]">
        {interestedIn.map((item, i) => {
          return (
            <section
              key={item.category}
              className="border border-textDarkGrey rounded-[10px]"
            >
              <Image
                src={item.image}
                alt={"alt"}
                className="w-[275px] lg:w-[450px] xd:w-[626px] h-[261px] lg:h-[290px] xd:h-[353px] rounded-t-[10px]"
                style={{ objectFit: "cover" }}
              />

              <div className="px-6 py-6 lg:py-0 lg:pt-4 lg:pb-10 xd:pb-14 w-[275px] lg:w-[450px] xd:w-[626px] flex-grow bg-white rounded-b-[10px] space-y-4">
                <div className="pb-1 w-full text-size-card text-primary font-normal border-b border-textDarkGrey">
                  {item.category}
                </div>
                <div className="mt-2 text-size-title2 font-bold text-[#1E1E1C]">
                  {item.title}
                </div>
                <div className="h-fit md:h-12 text-size-button">
                  {item.description}
                </div>
              </div>
            </section>
          );
        })}
      </main>
    </main>
  );
};

export default InterestedInWhatYou;
