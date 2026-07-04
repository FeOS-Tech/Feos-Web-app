import AboutCompany from "@/src/components/AboutCompany";
import Carousel from "@/src/components/Carousel";
import ContactUs from "@/src/components/ContactUs";
import InsightsStories from "@/src/components/InsightsStories";
import OurServices from "@/src/components/OurServices";
import WantToJoinUs from "@/src/components/WantToJoinUs";
import WhyFeOS from "@/src/components/WhyFeOS";
import React from "react";

const Home = () => {
  return (
    <main>
      {/* <div><Testcomponent/></div> */}
      <Carousel />
      {/* about section  */}
      <AboutCompany />
      {/* Insights and Story Section */}
      <InsightsStories />
      {/* Want to join us  */}
      <WantToJoinUs />
      {/* Our services  */}
      <OurServices />
      {/* WhyFeOS Section */}
      <WhyFeOS />
      {/* Contact Us  */}
     <div className="pt-12">
     <ContactUs title={"CONTACT US"}  subtitle={"Consult us to get your doubts cleared"}/>
    
      </div>  {/* NewsLetter */}
      
    </main>
  );
};

export default Home;
