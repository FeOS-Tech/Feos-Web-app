import React from "react";
import Button from "./reusableComponents/Button";
import Card from "./reusableComponents/Card";
import CardImage1 from "../../public/OurServices/1.png";
import CardImage2 from "../../public/OurServices/2.png";
import CardImage3 from "../../public/OurServices/3.png";
import CardImage4 from "../../public/OurServices/4.png";
import Link from "next/link";
const OurServices = () => {
  const services = [
    {
      tilte: "Application Services",
      image:CardImage1,
      description:
        "Your DevOps and Automation Implementation made easier with our DevOps Engineers",
      link: "/",
      secondTitle:"Embedded DevOps"
    },
    {
      tilte: "Staff Augmentation",
       image: CardImage2,
      description:
        "Hiring skilled ServiceNow Programmers is now possible due to our Staff Augmentation",
      link: "/",
      secondTitle:"ServiceNow"
    },
    {
      tilte: "Technology Consulting",
      image: CardImage3,
      description:
        "We develop solutions with latest of tech that provides you the cutting edge over others",
      link: "/",
      secondTitle:"IT Development"
    },
    {
      tilte: "Training",
      image: CardImage4,
      description:
        "Train with our Experienced Specialists in Embedded Systems Technology",
      link: "/",
      secondTitle:"Embedded Systems"
    },
  ];
  return (
    <section className="flex flex-col items-center p-0 m-0 home-tb-margin">
      <div className="text-center">
        <h1 className="text-size-title font-bold text-[#1E1E1C]">Our Services</h1>
        <p className="text-size-card text-[#575756] 2xs:w-80 sm:w-auto m-auto">
          Technological Services that are class-leading and future ready for you
        </p>
      </div>
      <div className="gap-6 my-3 md:grid md:grid-cols-2">
        {services.map((items) => (
          <div className="mt-12">
            <Card
              title={items.tilte}
              description={items.description}
              CardImage={items.image}
              secondTitle={items.secondTitle}
            />
          </div>
        ))}
      </div>
      <Link href={'/services'} className="m-3">
        <Button text="More of our Services" />
      </Link>
    </section>
  );
};

export default OurServices;
