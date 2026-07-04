import HeroSection from "@/src/components/reusableComponents/HeroSection";
import NewsRoomCard from "@/src/components/reusableComponents/NewsRoomCard";
import React from "react";
import newsRoomHero from "../../public/imageAssets/NR@2x.png";
import newsRoomHeroMobile from "../../public/imageAssets/NR@3x.png";
import Link from "next/link";
import Button from "@/src/components/reusableComponents/Button";

function NewsRoom() {
  const newsRoomArr = [
    {
      link: "/",
      title:
        "FeOS Partners with Leading Cloud Provider to Expand Cloud Migration Services",
      description:
        "FeOS announced a new partnership with a leading cloud provider to expand its cloud migration services. This partnership will enable FeOS to offer its customers more options and flexibility when it comes to migrating their IT infrastructure to the cloud.",
      date: "April 15, 2023",
    },
    {
      link: "/",
      title: "Automotive",
      description:
        "Discover how we’re helping automotive companies drive the mobility ecosystem forward.",
      date: "April 18, 2023",
    },
    {
      link: "/",
      title: "Consumer Goods",
      description:
        "Driving consumer goods innovation, technology transformation and personalized customer experiences.",
      date: "April 22, 2023",
    },
  ];
  return (
    <div>
      <main>
        <HeroSection
          src={newsRoomHero}
          mblSrc={newsRoomHeroMobile}
          alt="News Room Image"
          description="See through the latest reports and trends across the Industry."
          title="News Room"
        />
      </main>
      <div className="grid grid-cols-1 md:grid-cols-2 py-10 gap-5 max-w-[80%] m-auto">
        {newsRoomArr.map((item, i) => {
          return (
            <div className=" ">
              <NewsRoomCard
                title={item.title}
                description={item.description}
                date={item.date}
              />
            </div>
          );
        })}
      </div>
      <section className="mt-4 md:mt-16 lg:mt-28 xd:mt-32 flex flex-col lg:flex-row justify-center items-center mx-auto gap-x-6 xd:gap-x-5">
        <div className="my-4 text-xs md:text-lg lg:text-base xd:text-2xl text-feosBlack mx-8 md:max-w-xl lg:max-w-3xl xd:max-w-7xl md:text-start">
          Thank you for your interest in our Company. If you would like to learn more about our company or inquire about our future plans, please contact us. We look forward to hearing from you!
        </div>
        <Link href={"/about/contactUs"}>
          <div>
            <Button text="Contact Us" />
          </div>
        </Link>
      </section>
    </div>
  );
}

export default NewsRoom;
