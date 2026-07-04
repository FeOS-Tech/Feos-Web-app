import { insights, navButton } from "@/src/helpers/data";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useState } from "react";
import { blogURL, pages } from "@/src/helpers/allRoutes";

const Banner = ({ src, alt, pageCategory, title, description, textColor }) => {
  return (
    <main className="relative flex items-start justify-start">
      <Image
        src={src}
        alt={alt}
        className="w-full h-full"
        style={{ objectFit: "cover" }}
      />
      {/* relative py-5 lg:py-0 xd:py-0 px-8 lg:px-12 xd:px-48 */}
      <section
        className={`absolute top-0 right-0 bottom-0 left-0 navbar_padding_x_axis flex flex-col items-start justify-center ${
          textColor === "black" ? `text-feosBlack` : `text-white`
        }`}
      >
        <div className="relative w-fit">
          <span className="h-[2px] absolute bottom-0 xd:-bottom-1 left-0 right-0 bg-gradient-to-tr from-[#E30613] to-[#BE1622]"></span>
          <div className="text-size-title2 pb-[2px] inline-block">
            {pageCategory}
          </div>
        </div>
        <div className="text-size-bigTitle my-2 md:my-5 lg:my-6 xd:my-8 font-bold">
          {title}
        </div>
        <div className="text-size-button">{description}</div>
      </section>
    </main>
  );
};

export const GradientButton = ({
  title,
  children,
  active,
  setActive,
  textColor,
  color1,
  color2,
  color3,
}) => {
  const router = useRouter();

  const myGradient = `linear-gradient(to right, ${color1}, ${color2}, ${color3})`;

  return (
    <section
      style={
        {
          // background: myGradient,
        }
      }
      className="text-size-card xd:text-[20px] text-center rounded-[10px] cursor-pointer hover:shadow-xl transition transform duration-300 ease-in-out shadow-[#000]"
      // className="p-[2px] text-size-card xd:text-[20px] text-center rounded-[10px] cursor-pointer hover:shadow-2xl hover:scale-105 transition transform duration-300 ease-in-out shadow-[#000]"
    >
      <div
        style={{
          background:
            (children === "Insights" &&
              router.pathname.includes(pages.insights)) ||
            children === active
              ? myGradient
              : "",
        }}
        className={`px-4 md:px-8 xd:px-16 py-2 md:py-4 xd:py-7 w-full h-full flex items-center justify-center rounded-[8px] ${
          (children === "Insights" &&
            router.pathname.includes(pages.insights)) ||
          children === active
            ? `text-white font-semibold bg-transparent`
            : `text-black font-normal bg-footerBg`
        } `}
        onClick={() => {
          setActive(children);
          // router.push(
          //   `/services/${children.split(" ").join("_").toLowerCase()}/${title
          //     .split(" ")
          //     .slice(0, 2)
          //     .join("-")
          //     .toLowerCase()}`
          // );
        }}
      >
        {children}
      </div>
    </section>
  );
};

const SlugTemplateInsights = ({
  the_pageCategory,
  the_word,
  blogStartRoute,
}) => {
  const router = useRouter();
  // console.log("[slug] router:", router);

  const [active, setActive] = useState(null);

  // console.log("router", router);
  // console.log("router.query.slug", router.query.slug);
  // console.log("word", word);

  // let the_word = word?.replace(/([A-Z])/g, "$1").trim();

  // const the_pageCategory =
  //   router.pathname.split("/")[1].charAt(0).toLocaleUpperCase() +
  //   router.pathname.split("/")[1].slice(1);
  // const the_title = item.title.split(" ").slice(0, 2).join(" ");

  // console.log("the_pageCategory", the_pageCategory);
  // console.log("the_word", the_word);

  return (
    <>
      <main>
        {insights
          .filter((item, i) => item.slug === the_word)
          .map((item, i) => {
            const { image, title, description, color, articles, gradient } =
              item;
            return (
              <div
                key={i}
                className="flex flex-col items-center justify-center"
              >
                <Banner
                  src={image}
                  alt={title}
                  pageCategory={the_pageCategory}
                  title={title.split(" ").slice(0, 2).join(" ")}
                  description={description}
                  textColor={color}
                />

                <section className="navbar_padding_x_axis py-4 xd:py-8 w-full grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 md:gap-5 xl:gap-9 bg-footerBg">
                  {/* <section className="navbar_padding_x_axis py-4 xd:py-8 w-full flex items-center justify-between bg-footerBg"> */}
                  {navButton?.map((btn, i) => {
                    return (
                      <GradientButton
                        key={i}
                        title={title}
                        // children={btn.name.split(" ").slice(0, 2).join(" ")}
                        children={btn.name}
                        active={active}
                        setActive={setActive}
                        textColor={color}
                        color1={gradient?.color1}
                        color2={gradient?.color2}
                        color3={gradient?.color3}
                      />
                    );
                  })}
                </section>
                <main className="navbar_padding_x_axis px-8 sm:px-14 mt-10 lg:mt-16 xd:mt-36 mb-12 lg:mb-16 xd:mb-24 flex flex-col gap-y-10 lg:gap-y-14 2xl:gap-y-28">
                  {articles.map((subitem, i) => {
                    // console.log("subitem.title", subitem.title);
                    return (
                      <>
                        <main
                          key={i}
                          className="group relative m-auto max-w-4xl xl:max-w-5xl xd:max-w-7xl border border-feosBlack rounded-[10px] shadow-xl overflow-hidden"
                          onClick={() => {
                            if (
                              subitem.title ===
                              "Harnessing the Power of Embedded Linux"
                            ) {
                              router.push({
                                pathname: blogURL(
                                  blogStartRoute,
                                  subitem.title
                                ),
                              });
                            }
                          }}
                        >
                          <main
                            className={`z-50 w-fit ${
                              i % 2 === 0
                                ? `flex flex-col-reverse md:flex-row-reverse`
                                : `flex flex-col-reverse md:flex-row`
                            }`}
                          >
                            <section className=" md:w-[45%] z-30 pt-5 md:pt-0 pb-8 md:pb-0 px-4 md:px-6 lg:px-12 xd:px-20 flex flex-col items-center md:items-start justify-center bg-white md:space-y-5">
                              <div className="w-fit md:w-full pb-1 xd:pb-3 text-primary text-sm 2xl:text-base xd:text-xl border-b border-textDarkGrey">
                                {title.includes("ServiceNow Insights")
                                  ? title.split(" ").slice(0, 1)
                                  : title.split(" ").slice(0, 2).join(" ")}
                              </div>
                              <div className="my-2 sm:my-3 md:my-0 text-size-title text-center md:text-left font-bold">
                                {subitem.title}
                              </div>
                              <div className="text-size-button text-center md:text-left">
                                {subitem.description}
                              </div>
                            </section>
                            <section className=" md:w-[60%] z-20 md:h-80 xd:h-96">
                              <Image
                                src={subitem.image}
                                alt={subitem.title}
                                className="md:w-full md:h-full bg-contain bg-center transition transform duration-500 ease-in-out group-hover:scale-110"
                                style={{ objectFit: "cover" }}
                                // objectFit="cover" // how the image should be resized to fit the container
                                // objectPosition="center" // the position of the image within the container
                                priority={true} // whether to prioritize loading of this image
                                loading="eager" // how the image should be loaded
                              />
                            </section>
                          </main>
                          {/* progressBar like line */}
                          <div className="z-30 absolute bottom-0 w-0 group-hover:w-full h-1 bg-gradient-to-tr from-[#BE1622] to-[#E30613] rounded-[10px] transition-all transform duration-500 ease-in-out"></div>
                        </main>
                      </>
                    );
                  })}
                </main>
              </div>
            );
          })}
      </main>
    </>
  );
};

export default SlugTemplateInsights;

// http://localhost:3000/insights/ServicenowInsights/blog/helloworld?{%22link%22:%22/%22,%22title%22:%22ServiceNow%20Insights%22,%22slug%22:%22Servicenow%20Insights%22,%22description%22:%22Unlocking%20innovation%20in%20hybrid%20cloud%20environments%22,%22image%22:{%22src%22:%22/_next/static/media/ServiceNow@2x.d5916b97.png%22,%22height%22:1160,%22width%22:3132,%22blurDataURL%22:%22/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FServiceNow%402x.d5916b97.png&w=8&q=70%22,%22blurWidth%22:8,%22blurHeight%22:3},%22color%22:%22black%22,%22articles%22:[{%22title%22:%22Resiliency%20Lies%20in%20More%20Adaptive,%20Innovative%20Workflows%22,%22description%22:%22Some%20of%20the%20key%20DevOps%20processes%20and%20tools%20include%20continuous%20integration%20and%20delivery,%20automated%20testing,%20and%20infrastructure%20automation.%22,%22image%22:{%22src%22:%22/_next/static/media/cloud-download-icon-line-connection-circuit-board@2x.88a4f279.png%22,%22height%22:900,%22width%22:1772,%22blurDataURL%22:%22/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fcloud-download-icon-line-connection-circuit-board%402x.88a4f279.png&w=8&q=70%22,%22blurWidth%22:8,%22blurHeight%22:4}},{%22title%22:%22Improving%20efficiency%20with%20predictive%20intelligence%22,%22description%22:%22By%20automating%20repetitive%20and%20time-consuming%20tasks,%20teams%20can%20reduce%20errors,%20increase%20efficiency%22,%22image%22:{%22src%22:%22/_next/static/media/saas-concept-collage%20(3)@2x.708288d1.png%22,%22height%22:900,%22width%22:1772,%22blurDataURL%22:%22/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fsaas-concept-collage+%283%29%402x.708288d1.png&w=8&q=70%22,%22blurWidth%22:8,%22blurHeight%22:4}},{%22title%22:%22Zero-trust:%20What,%20why%20and%20how%20ServiceNow%20can%20help%22,%22description%22:%22DevOps%20teams%20need%20to%20ensure%20that%20APIs%20are%20deployed%20efficiently%20and%20in%20a%20way%20that%20can%20scale%20to%20meet%20changing%20demand.%22,%22image%22:{%22src%22:%22/_next/static/media/futuristic-smart-city-with-5g-global-network-technology@2x.ec1142bd.png%22,%22height%22:900,%22width%22:1772,%22blurDataURL%22:%22/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Ffuturistic-smart-city-with-5g-global-network-technology%402x.ec1142bd.png&w=8&q=70%22,%22blurWidth%22:8,%22blurHeight%22:4}},{%22title%22:%22Reimagining%20service%20for%20customers%22,%22description%22:%22Integrating%20AI%20into%20their%20DevOps%20processes%20and%20are%20actively%20working%20to%20refine%20and%20improve%20their%20practices.%22,%22image%22:{%22src%22:%22/_next/static/media/man-using-tablet-work-connect-with-others@2x.e5544ca5.png%22,%22height%22:900,%22width%22:1772,%22blurDataURL%22:%22/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fman-using-tablet-work-connect-with-others%402x.e5544ca5.png&w=8&q=70%22,%22blurWidth%22:8,%22blurHeight%22:4}}],%22gradient%22:{%22color1%22:%22%23BCCCD9%22,%22color2%22:%22#E2C7CC%22,%22color3%22:%22#A67C73%22}}
