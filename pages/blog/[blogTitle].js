import { harnessingLinux, insights } from "@/src/helpers/data";
import Image from "next/image";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
// import QuillEditor from "./section/quillEditor/quillEditor";
// import parse, { attributesToProps } from "html-react-parser";
// import Quill_Editor from "./section/Quill_Editor";
// import dynamic from "next/dynamic";

import CompOfEmbeddedLinux_IMG from "../../public/InsightsImages/section/article/harnessing-the-power-of-embedded-linux/Diagram@2x.png";
import Quotation from "./section/Quotation";
import InBrief from "./section/InBrief";
import ExploreMoreTopics from "./section/ExploreMoreTopics";
import Introduction from "./section/Introduction";
import AdvOfEmbeddedSys from "./section/AdvOfEmbeddedSys";
import InterestedInWhatYou from "./section/InterestedInWhatYou";
import AdvOfEmbeddedSys1 from "./section/AdvOfEmbeddedSys1";
import CompOfEmbeddedLinux from "./section/CompOfEmbeddedLinux";
import Conclusion from "./section/Conclusion";
import SocialIcons from "./section/SocialIcons";
import AboutTheAuthor from "./section/AboutTheAuthor";

// const Quill_Editor = dynamic(
//   () => {
//     return import("./section/quillEditor/Quill_Editor");
//   },
//   { ssr: false }
// );

export const Banner = ({ src, alt, pageCategory, title, description }) => {
  return (
    <main className="relative flex items-start justify-start">
      <Image
        src={src}
        alt={alt}
        className="w-full h-full md:h-[400px] lg:h-[450px] 2xl:h-[500px] xd:h-[697px]"
        // fill={false}
        style={{ objectFit: "cover" }}
        // layout="fill"
        // objectFit="cover"
      />
      {/* relative py-5 lg:py-0 xd:py-0 px-8 lg:px-12 xd:px-48 */}
      <div className="absolute w-full h-full opacity-50 bg-[#1E1E1C]"></div>
      <section
        className={`absolute top-0 md:top-12 right-0 bottom-0 left-0 navbar_padding_x_axis flex flex-col items-start justify-center text-white `}
      >
        <div className="relative w-fit">
          <span className="h-[2px] absolute bottom-0 xd:-bottom-1 left-0 right-0 bg-gradient-to-tr from-[#E30613] to-[#BE1622]"></span>
          <div className="text-size-title2 pb-[2px] inline-block">
            {pageCategory}
          </div>
        </div>
        <div className="text-size-bigTitle my-4 md:my-5 lg:my-6 xd:my-8 font-bold">
          {title}
        </div>
        <div className="text-size-paragraph space-x-4 md:space-x-10 xd:space-x-14">
          <span>12 April 2023</span>
          <span>5-Minute Read</span>
        </div>
      </section>
    </main>
  );
};

const Blog = () => {
  const router = useRouter();

  // console.log("router", router.query);
  const { slug, blogTitle } = router?.query;

  const [quillValue, setQuillValue] = useState("");

  // Quill_Editor
  const [content, setContent] = useState("");
  const [files, setFiles] = useState([]);

  const onEditorChange = (value) => {
    setContent(value);
    // console.log(content);
  };

  const onFilesChange = (files) => {
    setFiles(files);
  };
  // console.log("blogTitle", blogTitle);

  // function readingTime() {
  //   const text = document.getElementById("article").innerText;
  //   const wpm = 225;
  //   const words = text.trim().split(/\s+/).length;
  //   const time = Math.ceil(words / wpm);
  //   document.getElementById("time").innerText = time;
  // }
  // readingTime();

  return (
    <main>
      <main>
        {insights.map((item, i) =>
          item.articles
            .filter(
              (item) =>
                blogTitle?.toLowerCase().replace(/[\W_]+/g, "") ===
                item.title.toLowerCase().replace(/[\W_]+/g, "")
            )
            .map((subitem, i) => {
              const { image, title, description } = subitem;
              return (
                <main className="" key={subitem.title}>
                  {/* {item.title.includes("ServiceNow Insights")
                    ? item.title.split(" ").slice(0, 1)
                    : item.title.split(" ").slice(0, 2).join(" ")} */}
                  <Banner
                    src={image}
                    alt={title}
                    pageCategory={
                      item.title.includes("ServiceNow Insights")
                        ? item.title.split(" ").slice(0, 1)
                        : item.title.split(" ").slice(0, 2).join(" ")
                    }
                    title={title}
                    description={description}
                  />
                </main>
              );
            })
        )}
      </main>

      {/* Change name in packagejson
        Create the a tag in the social icons in article and other places
        Need name images
        Create the Quotation component
        Create "Interested in what you read, Check out some of our Embedded Systems Services" in pages\insights\[slug]\blog\[blogTitle].js
        Create "Image" in Components of Embedded Linux
        Check every key attribute in all .map function
        Props the articles data item(gradient color) for the AboutTheAuthor
        Check width(w-[80%]) of AboutTheAuthor in all responsive UI */}

      <main className="">
        <section className="mt-12 xd:mt-[60px] navbar_padding_x_axis w-full flex flex-col lg:flex-row items-start justify-center">
          <section className="w-full lg:w-[60%]">
            <InBrief arr={harnessingLinux.IN_BRIEF_CONTENT} />
          </section>
          <section className="w-full px-8 lg:px-0 lg:w-[40%] lg:ml-16 2xl:ml-28 xd:ml-[130px]">
            <section className="hidden lg:block">
              <ExploreMoreTopics
                category={"EmbeddedSystemsInsights"}
                article_slug_with_dashes={
                  "harnessing-the-power-of-embedded-linux"
                }
                // category={"CloudComputingInsights"}
                // article_slug_with_dashes={
                //   "Adopting-the-CALMS-framework-for-a-smooth-DevOps-transition"
                // }
              />
            </section>
            <SocialIcons />
          </section>
        </section>
        <section className="block lg:hidden mt-10 xd:mt-[60px] w-full lg:w-[40%]">
          <AboutTheAuthor author={harnessingLinux.AUTHOR} />
        </section>
        <main className="mt-10 xd:mt-[60px] w-full h-full flex flex-col items-start justify-center">
          <section className="navbar_padding_x_axis mb-12 xd:mb-[100px] flex flex-col lg:flex-row">
            <section className="lg:w-[60%] space-y-10">
              <Introduction
                heading={harnessingLinux.INTRODUCTION}
                arr={harnessingLinux.INTRODUCTION_CONTENT}
              />
              <section className="block lg:hidden lg:w-[40%] items-center">
                <Quotation quote={harnessingLinux.QUOTATION_1} />
              </section>
              <AdvOfEmbeddedSys
                arr={harnessingLinux.ADVANTAGES_OF_EMBEDDED_LINUX_CONTENT}
              />
            </section>
            <section className="hidden lg:block lg:w-[40%] items-center">
              <Quotation quote={harnessingLinux.QUOTATION_1} />
            </section>
          </section>
          <section className="w-full h-full">
            <InterestedInWhatYou />
          </section>
          <section className="navbar_padding_x_axis mt-[50px] xd:mt-[100px] flex">
            <section className="w-full lg:w-[60%]">
              {/* <AdvOfEmbeddedSys1 /> */}
              {/* <CompOfEmbeddedLinux /> */}
              <Introduction
                heading={harnessingLinux.COMPONENTS_OF_EMBEDDED_LINUX}
                arr={harnessingLinux.COMPONENTS_OF_EMBEDDED_LINUX_CONTENT}
              />
            </section>
            <section className="hidden lg:block w-[40%] invisible items-center bg-red-200">
              <Quotation />
            </section>
          </section>
          <div className="py-12 xd:py-24 w-full flex items-center justify-center">
            <Image
              src={CompOfEmbeddedLinux_IMG}
              alt={"alt"}
              className="w-[326px] lg:w-[550px] xd:w-[756.5px] h-[210px] lg:h-[350px] xd:h-[486px] rounded-t-[10px]"
              style={{ objectFit: "cover" }}
            />
          </div>
          <section className="navbar_padding_x_axis flex flex-col lg:flex-row items-center justify-center">
            <section className="lg:w-[60%]">
              {/* <Conclusion /> */}
              <Introduction
                heading={harnessingLinux.CONCLUSION}
                arr={harnessingLinux.CONCLUSION_CONTENT}
              />
              <section className="lg:w-[55%] px-8 lg:px-0">
                <SocialIcons />
              </section>{" "}
              <section className="block lg:hidden">
                <ExploreMoreTopics
                  category={"EmbeddedSystemsInsights"}
                  article_slug_with_dashes={
                    "harnessing-the-power-of-embedded-linux"
                  }
                />
              </section>
            </section>
            <section className="hidden lg:block lg:w-[40%]">
              <AboutTheAuthor author={harnessingLinux.AUTHOR} />
            </section>
          </section>
        </main>
      </main>
    </main>
  );
};

export default Blog;

// <main>
//   {/* <QuillEditor quillValue={quillValue} setQuillValue={setQuillValue} /> */}
//   <div dangerouslySetInnerHTML={{ __html: quillValue }} />
//   {/* <Quill_Editor
//     placeholder={"Start Posting Something"}
//     onEditorChange={onEditorChange}
//     onFilesChange={onFilesChange}
//   /> */}
//   {/* <div>
//     {parse(quillValue, {
//       replace: (domNode) => {
//         if (domNode.attribs && domNode.name === "main") {
//           const props = attributesToProps(domNode.attribs);
//           return <div {...props} />;
//         }
//       },
//     })}
//   </div> */}
// </main>
