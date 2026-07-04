import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import Logo_mobile from "../../../public/imageAssets/logo/Logo_mobile.svg";
import Logo_lg from "../../../public/imageAssets/logo/Logo_lg.svg";
import Navbar_Drop from "./Navbar_Drop";
// import { Turn as Hamburger } from "hamburger-react";
import MenuIcon from "./menuIcon";
import { useRouter } from "next/router";
import { pages } from "@/src/helpers/allRoutes";
import Link from "next/link";

function Navbar({ data }) {
  const router = useRouter();
  const pathname = router.pathname;
  // console.log("router", router);

  const [showNavbar, setShowNavbar] = useState(false);
  const navbarRef = useRef(null);

  const [showInsights, setShowInsights] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showIndustries, setShowIndustries] = useState(false);
  const [showCareers, setShowCareers] = useState(false);
  const [showAbout_FeOS, setShowAbout_FeOS] = useState(false);
  // sub
  const [showApp_services, setShowApp_services] = useState(false);
  const [showStaff_augementation, setShowStaff_augementation] = useState(false);
  const [showTech_consulting, setShowTech_consulting] = useState(false);
  const [showTraining, setShowTraining] = useState(false);

  const desktop_navbar = [
    {
      name: "Insights",
      route: pages.insights,
      content: [
        {
          name: "Embedded Systems",
          href: "/insights/[slug]",
          // subRoute: `${pages.insights}/EmbeddedSystemsInsights`,
          subRoute: `/insights/embeddedSystems`,
        },
        {
          name: "Embedded DevOPS",
          href: "/insights/[slug]",
          // subRoute: `${pages.insights}/EmbeddedDevopsInsights`,
          subRoute: `/insights/embeddedDevops`,
        },
        {
          name: "ServiceNow",
          href: "/insights/[slug]",
          // subRoute: `${pages.insights}/ServicenowInsights`,
          subRoute: `/insights/serviceNow`,
        },
        {
          name: "Cloud Computing",
          href: "/insights/[slug]",
          // subRoute: `${pages.insights}/CloudComputingInsights`,
          subRoute: `/insights/cloudComputing`,
        },
        {
          name: "Cloud Migration",
          href: "/insights/[slug]",
          // subRoute: `${pages.insights}/CloudMigrationInsights`,
          subRoute: `/insights/cloudMigration`,
        },
      ],
    },
    {
      name: "Services",
      route: pages.services,
      content: [
        {
          sub_heading: "Application Services",
          subRoute: "/services/ApplicationServices",
          sub_content: [
            {
              name: "Cloud Computing",
              route: "/services/ApplicationServices/CloudComputing",
            },
            {
              name: "Cloud Migration",
              route: "/services/ApplicationServices/CloudMigration",
            },
            {
              name: "Embedded Systems",
              route: "/services/ApplicationServices/EmbeddedSystems",
            },
            {
              name: "Embedded DevOps",
              route: "/services/ApplicationServices/EmbeddedDevOps",
            },
            {
              name: "ServiceNow",
              route: "/services/ApplicationServices/ServiceNow",
            },
          ],
        },
        {
          sub_heading: "Staff Augmentation",
          subRoute: "/services/StaffAugmentation",
          sub_content: [
            {
              name: "Embedded Systems",
              route: "/services/StaffAugmentation/EmbeddedSystems",
            },
            {
              name: "Embedded DevOps",
              route: "/services/StaffAugmentation/EmbeddedDevOps",
            },
            {
              name: "ServiceNow",
              route: "/services/StaffAugmentation/ServiceNow",
            },
          ],
        },
        {
          sub_heading: "Technology Consulting",
          subRoute: "/services/TechnologyConsulting",
          sub_content: [
            {
              name: "IT Development",
              route: "/services/TechnologyConsulting/ITDevelopment",
            },
            {
              name: "Service Delivery",
              route: "/services/TechnologyConsulting/ServiceDelivery",
            },
            {
              name: "Program Management",
              route: "/services/TechnologyConsulting/ProgramManagement",
            },
          ],
        },
        {
          sub_heading: "Training",
          subRoute: "/services/Training",
          sub_content: [
            {
              name: "Embedded Systems",
              route: "/services/Training/EmbeddedSystems",
            },
            {
              name: "Embedded DevOps",
              route: "/services/Training/EmbeddedDevOps",
            },
            { name: "ServiceNow", route: "/services/Training/ServiceNow" },
            {
              name: "Cloud Computing",
              route: "/services/Training/CloudComputing",
            },
            {
              name: "MERN Stack",
              route: "/services/Training/MERNStack",
            },
            {
              name: "Graphic Design",
              route: "/services/Training/VisualDesign",
            },
          ],
        },
      ],
    },
    {
      name: "Industries",
      route: pages.industries,
      content: [
        {
          name: "Health",
          href: "/industries/[category]",
          subRoute: "/industries/health",
        },
        {
          name: "Automotive",
          href: "/industries/[category]",
          subRoute: "/industries/automotive",
        },
        {
          name: "Consumer Goods",
          href: "/industries/[category]",
          subRoute: "/industries/consumer",
        },
      ],
    },
    {
      name: "Careers",
      route: pages.careers,
      content: [
        {
          name: "People",
          subRoute: "/careers/OurPeople",
        },
        {
          name: "Culture",
          subRoute: "/careers/Culture",
        },
        {
          name: "Join Us",
          subRoute: "/careers/JoinUs",
        },
      ],
    },
    {
      name: "About FeOS",
      route: pages.aboutFeOS,
      content: [
        {
          name: "Contact Us",
          subRoute: "/about/contactUs",
        },
        {
          name: "Leadership",
          subRoute: "/about/leadership",
        },
        {
          name: "Our Guiding Principles",
          subRoute: "/about/guidingPrinciple",
        },
        {
          name: "News Room",
          subRoute: "/about/NewsRoom",
        },
        {
          name: "Articles",
          subRoute: "/about/articles",
        },
      ],
    },
  ];

  const Insights = [
    {
      name: "Embedded Systems",
      route: "/insights/embeddedSystems",
    },
    {
      name: "Embedded DevOPS",
      route: "/insights/embeddedDevops",
    },
    {
      name: "ServiceNow",
      route: "/insights/serviceNow",
    },
    {
      name: "Cloud Computing",
      route: "/insights/cloudComputing",
    },
    {
      name: "Cloud Migration",
      route: "/insights/cloudMigration",
    },
  ];
  const Industries = [
    {
      name: "Health",
      route: "/industries/health",
    },
    {
      name: "Automotive",
      route: "/industries/automotive",
    },
    {
      name: "Consumer Goods",
      route: "/industries/consumer",
    },
  ];
  const Careers = [
    {
      name: "People",
      route: "/careers/OurPeople",
    },
    {
      name: "Culture",
      route: "/careers/Culture",
    },
    {
      name: "Join Us",
      route: "/careers/JoinUs",
    },
  ];
  const About_FeOS = [
    {
      name: "Contact Us",
      route: "/about/contactUs",
    },
    {
      name: "Leadership",
      route: "/about/leadership",
    },
    {
      name: "Our Guiding Principles",
      route: "/about/guidingPrinciple",
    },
    {
      name: "News Room",
      route: "/about/NewsRoom",
    },
    {
      name: "Articles",
      route: "/about/articles",
    },
  ];

  const onRouteClick = (route) => {
    router.push(route);
    // console.log("route", route);
  };

  const closeAllDropdown = () => {
    setShowNavbar(false);
    setShowInsights(false);
    setShowServices(false);
    setShowIndustries(false);
    setShowCareers(false);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onInsightsClick = () => {
    setShowInsights(!showInsights);
    setShowServices(false);
    setShowIndustries(false);
    setShowCareers(false);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onServicesClick = () => {
    setShowInsights(false);
    setShowServices(!showServices);
    setShowIndustries(false);
    setShowCareers(false);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onIndustriesClick = () => {
    setShowInsights(false);
    setShowServices(false);
    setShowIndustries(!showIndustries);
    setShowCareers(false);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onCareersClick = () => {
    setShowInsights(false);
    setShowServices(false);
    setShowIndustries(false);
    setShowCareers(!showCareers);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onAbout_FeOSClick = () => {
    setShowInsights(false);
    setShowServices(false);
    setShowIndustries(false);
    setShowCareers(false);
    setShowAbout_FeOS(!showAbout_FeOS);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };

  // sub
  const onApp_servicesClick = () => {
    setShowApp_services(!showApp_services);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onStaff_augumentationClick = () => {
    setShowApp_services(false);
    setShowStaff_augementation(!showStaff_augementation);
    setShowTech_consulting(false);
    setShowTraining(false);
  };
  const onTech_consultingClick = () => {
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(!showTech_consulting);
    setShowTraining(false);
  };
  const onTrainingClick = () => {
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(!showTraining);
  };

  const onMenuClick = () => {
    setShowNavbar(!showNavbar);
    setShowInsights(false);
    setShowServices(false);
    setShowIndustries(false);
    setShowCareers(false);
    setShowAbout_FeOS(false);
    // sub
    setShowApp_services(false);
    setShowStaff_augementation(false);
    setShowTech_consulting(false);
    setShowTraining(false);
  };

  //! Closes the navBar by clicking outside the component
  // useEffect(() => {
  //   document.addEventListener("mousedown", (e) => {
  //     if (!navbarRef.current?.contains(e.target)) {
  //       setShowNavbar(false);
  //     }
  //   });
  // }, [showNavbar]);

  return (
    <nav
      style={{
        // backdropFilter: `blur(50px) saturate(250%)`,
        // WebkitBackdropFilter: `blur(50px) saturate(250%)`,
        // backgroundColor: "#fff",
        // opacity: "98%",
        /* From https://css.glass */
        background: "rgba(255, 255, 255, 0.9)",
        boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
        backdropF: `blur(8.6px)`,
        WebkitBackdropFilter: `blur(8.6px)`,
      }}
      className="sticky top-0 z-50 shadow-md"
    >
      <main className="relative py-5 lg:py-0 xd:py-0 navbar_padding_x_axis">
        <section className="flex items-center justify-between">
          <section
            onClick={() => {
              router.push(pages.home);
            }}
          >
            {/* mobile to md:Logo_mobile */}
            <div className="lg:hidden cursor-pointer">
              <Image src={Logo_mobile} alt="FeOS Logo" />
            </div>
            {/* lg:Logo_lg */}
            <div className="hidden lg:block cursor-pointer">
              <Image
                src={Logo_lg}
                alt="FeOS Logo"
                className="h-7 xd:h-11 w-fit"
              />
            </div>
          </section>

          {/* mobile to lg:Hamburger Menu */}
          <div className="lg:hidden w-[32px] h-[22px] -mt-3">
            <MenuIcon showNavbar={showNavbar} onMenuClick={onMenuClick} />
          </div>

          {/* lg:All Navigations */}
          <main className="hidden lg:inline-flex">
            {desktop_navbar.map((item, i) => {
              return (
                <section key={i} className="group navigate_heading">
                  <div
                    className={`navigate_border ${
                      item.name === "Insights" ||
                      item.name === "Industries" ||
                      item.name === "Careers" ||
                      item.name === "About FeOS"
                        ? `relative`
                        : ``
                    }`}
                    onClick={() => {
                      router.push(item?.route);
                    }}
                  >
                    {item.name}
                    <main
                      className={`showNavigate_con_shell_1 ${
                        item.name === "Services"
                          ? `w-full`
                          : item.name === "Insights"
                          ? `rounded-b-md top-[38.5px] xd:top-[55px] -left-16`
                          : item.name === "Careers"
                          ? `rounded-b-md top-[38.5px] xd:top-[55px] -left-7`
                          : `rounded-b-md top-[38.5px] xd:top-[55px] -left-[90%]`
                      }`}
                    >
                      <section
                        className={`showNavigate_con_shell_2 ${
                          item.name === "Services"
                            ? `navbar_padding_x_axis`
                            : `px-8 xd:px-10`
                        }`}
                      >
                        {item.name === "Services" ? (
                          <main className="flex items-start justify-between">
                            {item.content.map((sub_item, i) => {
                              return (
                                <section
                                  className="space-y-2 xd:space-y-4"
                                  key={i}
                                >
                                  {/* <Link
                                    href={`${sub_item?.subRoute}`}
                                    // as={`${sub_item.subRoute}`}
                                  > */}
                                  <div
                                    className="navigate_subHeading font-semibold"
                                    onClick={() =>
                                      onRouteClick(sub_item.subRoute)
                                    }
                                  >
                                    {sub_item.sub_heading}
                                  </div>
                                  {/* </Link> */}
                                  {sub_item.sub_content.map((item, i) => {
                                    return (
                                      <div
                                        className="navigate_subHeading"
                                        key={i}
                                        onClick={() => onRouteClick(item.route)}
                                      >
                                        {item.name}
                                      </div>
                                    );
                                  })}
                                </section>
                              );
                            })}
                          </main>
                        ) : (
                          item.content.map((sub_item, i) => {
                            return (
                              <div
                                key={i}
                                className="navigate_subHeading"
                                // onClick={() => {
                                // console.log(
                                //   `navigation check: ${sub_item.subRoute}`
                                // );
                                // console.log("pathname", pathname);
                                // console.log("asPath", router.asPath);
                                // }}
                              >
                                <Link
                                  href={`${sub_item?.href}`}
                                  as={`${sub_item.subRoute}`}
                                >
                                  {/* {router.asPath} - */}
                                  {sub_item.name}
                                </Link>
                              </div>
                            );
                          })
                        )}
                      </section>
                    </main>
                  </div>
                </section>
              );
            })}
          </main>
        </section>

        {/* // router.push({
                                  //   pathname: `${sub_item.subRoute}`,
                                  //   query: { slug: "EmbeddedSystemsInsights" },
                                  // });
                                  // router.replace(`${sub_item.subRoute}`);
                                  // router.push({
                                  //   pathname: `${pages.insights}${sub_item.subRoute}`,
                                  //   // pathname: `/${item.slug.replace(/ /g, "")}`,
                                  //   // query: item,
                                  // });
                                  // router.replace(sub_item.subRoute); */}
        {/* mobile to lg:Component that shows when Hamburger menu is clicked */}
        <main>
          <Navbar_Drop
            navbarRef={navbarRef}
            showNavbar={showNavbar}
            // state
            showInsights={showInsights}
            showServices={showServices}
            showIndustries={showIndustries}
            showCareers={showCareers}
            showAbout_FeOS={showAbout_FeOS}
            // sub state
            showApp_services={showApp_services}
            showStaff_augementation={showStaff_augementation}
            showTech_consulting={showTech_consulting}
            showTraining={showTraining}
            // fn.
            closeAllDropdown={closeAllDropdown}
            onInsightsClick={onInsightsClick}
            onServicesClick={onServicesClick}
            onIndustriesClick={onIndustriesClick}
            onCareersClick={onCareersClick}
            onAbout_FeOSClick={onAbout_FeOSClick}
            // sub fn.
            onApp_servicesClick={onApp_servicesClick}
            onStaff_augumentationClick={onStaff_augumentationClick}
            onTech_consultingClick={onTech_consultingClick}
            onTrainingClick={onTrainingClick}
            // Array
            Insights={Insights}
            Industries={Industries}
            Careers={Careers}
            About_FeOS={About_FeOS}
          />
        </main>
      </main>
    </nav>
  );
}

export async function getStaticPaths() {
  const desktop_navbar = [
    {
      name: "Insights",
      route: pages.insights,
      content: [
        {
          name: "Embedded Systems",
          subRoute: "EmbeddedSystemsInsights",
        },
        {
          name: "Embedded DevOPS",
          subRoute: "EmbeddedDevopsInsights",
        },
        {
          name: "ServiceNow",
          subRoute: "ServicenowInsights",
        },
        {
          name: "Cloud Computing",
          subRoute: "CloudComputingInsights",
        },
        {
          name: "Cloud Migration",
          subRoute: "CloudMigrationInsights",
        },
      ],
    },
  ];

  const paths = desktop_navbar[0].content.map((sub_item) => ({
    params: { slug: sub_item.subRoute },
  }));

  return { paths, fallback: true };
}

export async function getStaticProps({ params }) {
  const { slug } = params;

  // Fetch data for the given slug here
  // For simplicity, we'll just use a hardcoded object
  const data = {
    title: `Insights: ${slug}`,
    content: `This is the content for the ${slug} insights page.`,
  };

  return { props: { data }, revalidate: 1 };
}

export default Navbar;
