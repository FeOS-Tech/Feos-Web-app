import React from "react";
import Image from "next/image";
import Button from "@/src/components/reusableComponents/Button";
import { services } from "@/src/helpers/data";
import Link from "next/link";

function SlugTemplateServices({ heading, subHeading }) {
  return (
    <main>
      {services
        ?.filter((item) => item?.heading === heading)
        ?.map((item, i) =>
          item?.subHeading?.filter((item) => item?.name === subHeading)
        )
        ?.map((item) => {
          // console.log("last item", item);
          const {
            description,
            banner_img,
            banner_img_Desk,
            title,
            para_1,
            title2,
            para_2,
            title3,
            para_3,
            asPara,
            image,
            How_We_Do_Things,
            contact_us_message,
          } = item[0];
          // console.log(image);
          return (
            <main className="">
              <div className="Hero-section relative">
                <Image
                  className="block md:hidden"
                  src={banner_img}
                  loading="lazy"
                  alt={heading}
                  placeholder="blur"
                  // blurDataURL={banner_img}
                />
                <Image
                  className="md:block hidden"
                  src={banner_img_Desk}
                  loading="lazy"
                  alt={heading}
                  placeholder="blur"
                  // blurDataURL={banner_img}
                />
                <div class="absolute flex flex-col gap-2 bottom-1/2 translate-y-1/2 w-[80%] navbar_padding_x_axis">
                  <p class="text-size-card md:text-size-title2 text-white">
                    {heading}
                  </p>
                  <div className="bg-primary w-[50%] h-[1px]"></div>
                  <h3 class="text-size-bigTitle text-white font-bold">
                    {subHeading}
                  </h3>
                  <p class="text-size-title2 text-white">{description}</p>
                </div>
              </div>

              {/* aritcle  */}
              <article className="navbar_padding_x_axis">
                {/* Article section  */}
                <div className="md:flex md:items-center md:justify-center gap-4 my-12 md:my-28">
                  <div className="md:w-[60%] flex flex-col gap-8">
                    <h1 className="text-size-ArticletHead font-bold">
                      {title}
                    </h1>
                    <p className="text-size-card font-normal">{para_1}</p>
                  </div>
                  <Image
                    alt={title}
                    className={`max-w-[224px] md:max-w-sm m-auto  mt-6 md:m-auto`}
                    src={image.image_url}
                  />
                </div>
                {heading === "Application Services" && (
                  <div>
                    <p>{asPara}</p>
                  </div>
                )}
                {heading == "Staff Augmentation" && (
                  <div className="flex flex-col gap-12">
                    <h1 className="text-size-ArticletHead font-bold">
                      {title2}
                    </h1>
                    <p className="text-size-card font-normal">{para_2}</p>
                    <Image
                      className="rounded-md shadow-lg"
                      src={How_We_Do_Things.banner_img_training}
                      alt={How_We_Do_Things.Admessage}
                    />
                    <h1 className="text-size-ArticletHead font-bold ">
                      {title3}
                    </h1>
                    <p className="text-size-card font-normal">{para_3}</p>
                  </div>
                )}

                {/* bullet points  */}
                <h1 className="text-size-ArticletHead font-bold mt-16">
                  {How_We_Do_Things?.heading}
                </h1>
                <p className="text-size-card font-normal my-5">
                  {How_We_Do_Things?.description}
                </p>
                <section>
                  <div className="md:grid grid-cols-3">
                    {heading === "Technology Consulting" &&
                      How_We_Do_Things?.cards.map((item) => {
                        return (
                          <div className="border md:col-span-1 shadow-lg border-black max-w-[320px] md:max-w-none md:m-4 mx-auto rounded-lg text-left p-7 flex flex-col gap-2 my-5">
                            <h1 className="text-size-title font-bold">
                              {item.title}
                            </h1>
                            <div className="m-auto bg-primary w-[95%]  h-[1px]"></div>
                            <p className="text-size-card font-normal mt-1">
                              {item.description}
                            </p>
                          </div>
                        );
                      })}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2">
                    {heading === "Training" &&
                      How_We_Do_Things?.accords.map((item) => {
                        return (
                          <div className="col-span-1 py-1 md:py-6 ">
                            <div className="flex flex-col gap-1 my-5 p-2 ">
                              <div className="flex items-center gap-2">
                                <Image src={How_We_Do_Things.arrow} alt="" />
                                <h1 className="text-size-title font-bold">
                                  {item.title}
                                </h1>
                              </div>
                              <p className="text-size-card font-normal mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* Application Services  */}

                  <div className="grid grid-cols-1 md:grid-cols-2">
                    {heading === "Application Services" &&
                      How_We_Do_Things?.asCards.map((items) => {
                        return (
                          <div className="group m-auto my-4 relative flex flex-col items-center justify-center rounded-lg max-w-xs xd:max-w-md text-feosBlack border border-gray-300 shadow-lg overflow-hidden">
                            <div className="xl:h-[28rem] xd:h-[31rem]">
                              <Image
                                src={items.image}
                                alt={items.title}
                                loading="lazy"
                                // placeholder="blur"
                                className="group-hover:scale-110 transition-all duration-500 ease-in-out"
                              />
                            </div>
                            <div
                              className={`absolute m-auto px-4 inset-0 top-auto bottom-9 flex flex-col items-start w-fit h-fit space-y-1.5`}
                            >
                              <div className="text-lg xd:text-2xl font-bold ">
                                {items.title}
                              </div>
                              <div className="bg-primary h-[1.5px] m-auto w-full"></div>
                              <div className="text-size-cardAppliServices xd:text-xl">
                                {items.description}
                              </div>
                            </div>
                            <button className="industries-knowMoreBtn absolute right-0 bottom-0 group-hover:scale-x-125 ">
                              <img
                                src="/Arrow@2x.png"
                                className="w-5"
                                alt="arrow"
                              />
                            </button>
                          </div>
                        );
                      })}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {heading === "Application Services" &&
                      How_We_Do_Things?.agumCards.map((item) => {
                        return (
                          <div className="col-span-1 py-1 md:py-6 ">
                            <div className="p-2 text-center">
                              <Image
                                className="p-3 m-auto"
                                src={item.image}
                                alt={item.description}
                              />
                              <p className="text-size-card font-normal mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                  {/* application service and staff agu  */}
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
                    {heading === "Staff Augmentation" &&
                      How_We_Do_Things?.agumCards.map((item) => {
                        return (
                          <div className="col-span-1 py-1 md:py-6 ">
                            <div className="p-2 text-center">
                              <Image
                                className="p-3 m-auto"
                                src={item.image}
                                alt={item.description}
                              />
                              <p className="text-size-card font-normal mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* top companies  */}
                  {heading === "Training" &&
                    How_We_Do_Things?.TopCompanies != "" && (
                      <Image
                        src={How_We_Do_Things?.TopCompanies}
                        className="mx-auto my-5 md:my-10 md:w-[40%]"
                        alt="Top companies"
                      />
                    )}
                </section>
                <section className="text-left md:text-center">
                  {heading === "Training" && (
                    <h1 className="text-size-title font-bold mt-4">
                      Why learn from us?
                    </h1>
                  )}
                  <div className="inline-table my-7">
                    {heading === "Training" &&
                      How_We_Do_Things.Why_learn_from_us.map((item) => (
                        <div className="flex gap-2 my-4">
                          <Image src={How_We_Do_Things.tick} alt="" />
                          <h3 className="">{item}</h3>
                        </div>
                      ))}
                  </div>
                </section>
              </article>
              {heading === "Training" && (
                <Image
                  src={How_We_Do_Things.banner_img_training}
                  alt={How_We_Do_Things.Admessage}
                />
              )}
              <div
                className={`md:grid grid-cols-4 md:w-[90%] navbar_padding_x_axis m-auto my-10 md:my-20`}
              >
                <h2
                  className={`text-size-card ${
                    heading === "Staff Augmentation"
                      ? "font-normal md:font-bold text-left"
                      : "font-bold text-center"
                  } mt-5  md:text-left col-span-3`}
                >
                  {contact_us_message}
                </h2>
                <div className=" mt-3 col-span-1">
                  <Link href={"/about/contactUs"}>
                    <Button text="Contact Us" />
                  </Link>
                </div>
              </div>
            </main>
          );
        })}
    </main>
  );
}

export default SlugTemplateServices;
