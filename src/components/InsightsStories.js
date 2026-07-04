import React, { useRef } from "react";
import Slider from "react-slick";
import { ArrBasicArrowLeftO, ArrBasicArrowRightO } from "lovedicons/dist/arrO";
import InsightsCard from "./reusableComponents/InsightsCard";
import Button from "./reusableComponents/Button";
import useWindowSize from "../shared/hooks/useWindowSize";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

const InsightsStories = () => {
  const size = useWindowSize();
  const width = size.width;

  const sliderRef = useRef(null);

  const insightArray = [
    {
      link: "/",
      title: "Cloud Computing",
      detailedTitle: "Unfolding the future of Cloud Computing",
      description:
        "The past two years have represented a period of dramatically compressed transformation, with COVID-19 as a key inflection point.",
      resourcePerson: "Sam",
      date: "07 Feb 2023",
      image: "/InsightsImages/1.png",
    },
    {
      link: "/",
      title: "Embedded Systems",
      detailedTitle: "Harnessing the Power of Embedded Linux",
      description:
        "This open-source ecosystem empowers developers to create customized and optimized solutions, reducing development costs and time-to-market.",
      resourcePerson: "Raashid Muhammed",
      date: "07 Feb 2023",
      image: "/InsightsImages/2.png",
    },
    {
      link: "/",
      title: "Embedded DevOps",
      detailedTitle: "5 Steps to take when doing DevOps implementation",
      description:
        "By following these five key steps, you can build a successful DevOps initiative that streamlines your software delivery process",
      resourcePerson: "Luqman Hakkim",
      date: "13 Feb 2023",
      image: "/InsightsImages/3.png",
    },
  ];

  // nextArrow
  const SlickRightArrow = (props) => {
    // const { onClick } = props;
    return (
      <button
        onClick={() => {
          sliderRef.current.slickNext();
        }}
        className="absolute z-40 top-1/2 right-2 cursor-pointer"
      >
        <ArrBasicArrowRightO className="h-8 w-8 p-2 font-bold text-feosBlack rounded-full shadow-md" />
      </button>
    );
  };
  // prevArrow
  const SlickLeftArrow = (props) => {
    return (
      <button
        onClick={() => {
          sliderRef.current.slickPrev();
        }}
        className="absolute z-40 top-1/2 left-2 cursor-pointer"
      >
        <ArrBasicArrowLeftO className="h-8 w-8 p-2 font-bold text-feosBlack rounded-full shadow-md" />
      </button>
    );
  };

  const settings = {
    dots: false,
    dotsClass: "slick-dots top-[360px]",
    infinite: true,
    speed: 500,
    slidesToShow: width < 550 ? 1 : width < 900 ? 2 : 3,
    slidesToScroll: 1,
    prevArrow: <SlickLeftArrow />,
    nextArrow: <SlickRightArrow />,
  };

  return (
    <main className="home-tb-margin">
      <section className="my-8 flex flex-col items-center justify-center">
        <div className="text-size-title text-feosBlack font-semibold mb-2">
          Insights & Stories
        </div>
        <div className="text-center text-size-paragraph text-textDarkGrey font-normal">
          {/* <div className="text-center text-xs text-textDarkGrey font-normal max-w-xs"> */}
          From insights to action, everything you need about technology is at
          your fingetips
        </div>
      </section>

      <div>
        <Slider {...settings} ref={sliderRef}>
          {insightArray.map((item) => {
            return (
              <div className="my-4">
                <InsightsCard
                  CardImage={item.image}
                  description={item.description}
                  detailedTitle={item.detailedTitle}
                  title={item.title}
                  resourcePerson={item.resourcePerson}
                  date={item.date}
                />
              </div>
            );
          })}
        </Slider>
      </div>

      <Link href={'/insights'} className="mt-8 flex items-center justify-center">
        <Button text="Explore more Insights" />
      </Link>
    </main>
  );
};

export default InsightsStories;
