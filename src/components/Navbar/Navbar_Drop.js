import React, { useEffect, useRef, useState } from "react";
import { FiPlus } from "react-icons/fi";
import { ArrChevronDownO } from "lovedicons/dist/arrO";
import { useRouter } from "next/router";
import { pages } from "@/src/helpers/allRoutes";

const Navbar_Drop = ({
  navbarRef,
  showNavbar,
  // state
  showInsights,
  showServices,
  showIndustries,
  showCareers,
  showAbout_FeOS,
  // sub state
  showApp_services,
  showStaff_augementation,
  showTech_consulting,
  showTraining,
  // fn.
  closeAllDropdown,
  onInsightsClick,
  onServicesClick,
  onIndustriesClick,
  onCareersClick,
  onAbout_FeOSClick,
  // sub fn.
  onApp_servicesClick,
  onStaff_augumentationClick,
  onTech_consultingClick,
  onTrainingClick,
  // Array
  Insights,
  Industries,
  Careers,
  About_FeOS,
}) => {
  const router = useRouter();

  const insightsRef = useRef(null);
  const [insightsHeight, setInsightsHeight] = useState("");

  const navbarArray = {
    Insights: "Insights",
    insightsRoute: pages.insights,
    Services: "Services",
    servicesRoute: pages.services,
    Industries: "Industries",
    industriesRoute: pages.industries,
    Careers: "Careers",
    careersRoute: pages.careers,
    About_FeOS: "About FeOS",
    aboutFeOSRoute: pages.aboutFeOS,
  };
  // const navbarArray = [
  //   {
  //     name: "Insights",
  //     route: "",
  //     // stateValue:
  //     // setState:
  //     // function:
  //   },
  //   {
  //     name: "Services",
  //     route: "",
  //     // stateValue:
  //     // setState:
  //     // function:
  //   },
  //   {
  //     name: "Industries",
  //     route: "",
  //     // stateValue:
  //     // setState:
  //     // function:
  //   },
  //   {
  //     name: "About FeOS",
  //     route: "",
  //     // stateValue:
  //     // setState:
  //     // function:
  //   },
  // ];

  const app_services = {
    app_services: "Application Services",
    route_app_services: "/services/ApplicationServices",
  };
  const staff_augementation = {
    staff_augementation: "Staff Augmentation",
    route_staff_augementation: "/services/StaffAugmentation",
  };
  const tech_consulting = {
    tech_consulting: "Technology Consulting",
    route_tech_consulting: "/services/TechnologyConsulting",
  };
  const training = {
    training: "Training",
    route_training: "/services/Training",
  };

  const App_Services = [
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
    { name: "ServiceNow", route: "/services/ApplicationServices/ServiceNow" },
  ];
  const Staff_Augumentation = [
    {
      name: "Embedded Systems",
      route: "/services/StaffAugmentation/EmbeddedSystems",
    },
    {
      name: "Embedded DevOps",
      route: "/services/StaffAugmentation/EmbeddedDevOps",
    },
    { name: "ServiceNow", route: "/services/StaffAugmentation/ServiceNow" },
  ];
  const Tech_Consulting = [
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
  ];
  const Training = [
    { name: "Embedded Systems", route: "/services/Training/EmbeddedSystems" },
    { name: "Embedded DevOps", route: "/services/Training/EmbeddedDevOps" },
    { name: "ServiceNow", route: "/services/Training/ServiceNow" },
    { name: "Cloud Computing", route: "/services/Training/CloudComputing" },
    { name: "MERN Stack", route: "/services/Training/MERNStack" },
    { name: "Graphic Design", route: "/services/Training/VisualDesign" },
  ];

  const onRouteClick = (route) => {
    router.push(route);
    closeAllDropdown();
  };

  useEffect(() => {
    setInsightsHeight(insightsRef?.current?.offsetHeight);
  }, [insightsRef]);

  return (
    <ul
      ref={navbarRef}
      style={{
        backdropFilter: `blur(50px) saturate(250%)`,
        WebkitBackdropFilter: `blur(50px) saturate(250%)`,
      }}
      className={`absolute z-40 left-0 top-[74px] py-3 w-full ${
        showNavbar ? "" : "hidden"
        // showNavbar ? "top-[74px]" : "-top-[223px]"
      } bg-textLightGrey/95 backdrop-blur-sm transform transition-all ease-in-out duration-700 shadow-lg`}
      // className={`absolute z-40 left-0 top-[74px] py-3 w-full ${
      //   showNavbar ? "" : "hidden"
      //   // showNavbar ? "top-[74px]" : "-top-[223px]"
      // } bg-textLightGrey/80 backdrop-blur-sm transform transition-all ease-in-out duration-700 shadow-lg`}
    >
      {/* Insights */}
      <li onClick={onInsightsClick} className="heading">
        <div
          onClick={() => {
            router.push(navbarArray.insightsRoute);
            closeAllDropdown();
          }}
          className="cursor-pointer"
        >
          {navbarArray.Insights}
        </div>
        <div className="iconCon">
          <FiPlus className={`plusIcon ${showInsights ? `rotate-45` : ``} `} />
        </div>
      </li>
      {showInsights ? (
        <section
          ref={insightsRef}
          style={{
            maxHeight: `${insightsHeight}px`,
            // backgroundColor: "#000"
          }}
          className={`${
            showInsights
              ? `top-11 w-full bg-footerBg/80 backdrop-blur-sm overflow-hidden`
              : ` max-h-0`
            // ? `top-11 w-full subMenu_transition bg-footerBg/80 backdrop-blur-sm duration-300 delay-200`
            // : `h-0 opacity-0`
          } transform transition-all duration-500 ease-in-out`}
        >
          {Insights.map((sub_item, i) => {
            return (
              <li className="sub_heading" key={i}>
                <div
                  className="sub_heading_value"
                  onClick={() => onRouteClick(sub_item.route)}
                >
                  {sub_item.name}
                </div>
              </li>
            );
          })}
        </section>
      ) : null}
      {/* Services */}
      <li onClick={onServicesClick} className="heading">
        <div
          onClick={() => {
            router.push(navbarArray.servicesRoute);
            closeAllDropdown();
          }}
          className="cursor-pointer"
        >
          {navbarArray.Services}
        </div>
        <div className="iconCon">
          <FiPlus className={`plusIcon ${showServices ? `rotate-45` : ``} `} />
        </div>
      </li>
      {showServices ? (
        <>
          {/* app_services */}
          <section className="bg-footerBg/80 backdrop-blur-sm">
            <li
              className="sub_heading_withBorder"
              onClick={onApp_servicesClick}
            >
              <div
                className={`${
                  showApp_services ? `font-semibold` : ``
                } cursor-pointer`}
                onClick={() => onRouteClick(app_services.route_app_services)}
              >
                {app_services.app_services}
              </div>
              <div className="iconCon">
                <ArrChevronDownO
                  className={`plusIcon ${
                    showApp_services ? `rotate-180` : ``
                  } `}
                />
              </div>
            </li>
            {showApp_services ? (
              <section className="pt-1 pb-2 bg-footerBg/80 backdrop-blur-sm">
                {App_Services.map((sub_item, i) => {
                  return (
                    <li className="para" key={i}>
                      <div
                        className="sub_heading_value"
                        onClick={() => onRouteClick(sub_item.route)}
                      >
                        {sub_item.name}
                      </div>
                    </li>
                  );
                })}
              </section>
            ) : null}
          </section>
          {/* staff_augementation */}
          <section className="bg-footerBg/80 backdrop-blur-sm">
            <li
              className="sub_heading_withBorder"
              onClick={onStaff_augumentationClick}
            >
              <div
                className={`${
                  showStaff_augementation ? `font-semibold` : ``
                } cursor-pointer`}
                onClick={() =>
                  onRouteClick(staff_augementation.route_staff_augementation)
                }
              >
                {staff_augementation.staff_augementation}
              </div>
              <div className="iconCon">
                <ArrChevronDownO
                  className={`plusIcon ${
                    showStaff_augementation ? `rotate-180` : ``
                  } `}
                />
              </div>
            </li>
            {showStaff_augementation ? (
              <section className="pt-1 pb-2 bg-footerBg/80 backdrop-blur-sm">
                {Staff_Augumentation.map((sub_item, i) => {
                  return (
                    <li className="para" key={i}>
                      <div
                        className="sub_heading_value"
                        onClick={() => onRouteClick(sub_item.route)}
                      >
                        {sub_item.name}
                      </div>
                    </li>
                  );
                })}
              </section>
            ) : null}
          </section>
          {/* tech_consulting */}
          <section className="bg-footerBg/80 backdrop-blur-sm">
            <li
              className="sub_heading_withBorder"
              onClick={onTech_consultingClick}
            >
              <div
                className={`${
                  showTech_consulting ? `font-semibold` : ``
                } cursor-pointer`}
                onClick={() =>
                  onRouteClick(tech_consulting.route_tech_consulting)
                }
              >
                {tech_consulting.tech_consulting}
              </div>
              <div className="iconCon">
                <ArrChevronDownO
                  className={`plusIcon ${
                    showTech_consulting ? `rotate-180` : ``
                  } `}
                />
              </div>
            </li>
            {showTech_consulting ? (
              <section className="pt-1 pb-2 bg-footerBg/80 backdrop-blur-sm">
                {Tech_Consulting.map((sub_item, i) => {
                  return (
                    <li className="para" key={i}>
                      <div
                        className="sub_heading_value"
                        onClick={() => onRouteClick(sub_item.route)}
                      >
                        {sub_item.name}
                      </div>
                    </li>
                  );
                })}
              </section>
            ) : null}
          </section>
          {/* training */}
          <section className="bg-footerBg/80 backdrop-blur-sm">
            <li className="px-4 sub_heading" onClick={onTrainingClick}>
              <div
                className={`${
                  showTraining ? `font-semibold` : ``
                } cursor-pointer`}
                onClick={() => onRouteClick(training.route_training)}
              >
                {training.training}
              </div>
              <div className="iconCon">
                <ArrChevronDownO
                  className={`plusIcon ${showTraining ? `rotate-180` : ``} `}
                />
              </div>
            </li>
            {showTraining ? (
              <section className="pt-1 pb-2 bg-footerBg/80 backdrop-blur-sm">
                {Training.map((sub_item, i) => {
                  return (
                    <li className="para" key={i}>
                      <div
                        className="sub_heading_value"
                        onClick={() => onRouteClick(sub_item.route)}
                      >
                        {sub_item.name}
                      </div>
                    </li>
                  );
                })}
              </section>
            ) : null}
          </section>
        </>
      ) : null}
      {/* Industries */}
      <li onClick={onIndustriesClick} className="heading">
        <div
          onClick={() => {
            router.push(navbarArray.industriesRoute);
            closeAllDropdown();
          }}
          className="cursor-pointer"
        >
          {navbarArray.Industries}
        </div>
        <div className="iconCon">
          <FiPlus
            className={`plusIcon ${showIndustries ? `rotate-45` : ``} `}
          />
        </div>
      </li>
      {showIndustries ? (
        <section className="bg-footerBg/80 backdrop-blur-sm">
          {Industries.map((sub_item, i) => {
            return (
              <li className="sub_heading" key={i}>
                <div
                  className="sub_heading_value"
                  onClick={() => onRouteClick(sub_item.route)}
                >
                  {sub_item.name}
                </div>
              </li>
            );
          })}
        </section>
      ) : null}
      <li onClick={onCareersClick} className="heading">
        <div
          onClick={() => {
            router.push(navbarArray.careersRoute);
            closeAllDropdown();
          }}
          className="cursor-pointer"
        >
          {navbarArray.Careers}
        </div>
        <div className="iconCon">
          <FiPlus className={`plusIcon ${showCareers ? `rotate-45` : ``} `} />
        </div>
      </li>
      {showCareers ? (
        <section className="bg-footerBg/80 backdrop-blur-sm">
          {Careers.map((sub_item, i) => {
            return (
              <li className="sub_heading" key={i}>
                <div
                  className="sub_heading_value"
                  onClick={() => onRouteClick(sub_item.route)}
                >
                  {sub_item.name}
                </div>
              </li>
            );
          })}
        </section>
      ) : null}
      <li onClick={onAbout_FeOSClick} className="heading">
        <div
          onClick={() => onRouteClick(navbarArray.aboutFeOSRoute)}
          // onClick={() => {
          //   router.push(navbarArray.aboutFeOSRoute);
          //   closeAllDropdown();
          // }}
          className="cursor-pointer"
        >
          {navbarArray.About_FeOS}
        </div>
        <div className="iconCon">
          <FiPlus
            className={`plusIcon ${showAbout_FeOS ? `rotate-45` : ``} `}
          />
        </div>
      </li>
      {showAbout_FeOS ? (
        <section className="bg-footerBg/80 backdrop-blur-sm">
          {About_FeOS.map((sub_item, i) => {
            return (
              <li className="sub_heading" key={i}>
                <div
                  className="sub_heading_value"
                  onClick={() => onRouteClick(sub_item.route)}
                >
                  {sub_item.name}
                </div>
              </li>
            );
          })}
        </section>
      ) : null}
    </ul>
  );
};

export default Navbar_Drop;
