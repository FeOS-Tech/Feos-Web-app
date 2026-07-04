// Health Images
import HealthBG from "../../public/industriesImages/health/Health@2x.png";
import HealthImg1 from "../../public/industriesImages/health/Mask Group 18@2x.png";
import HealthImg2 from "../../public/industriesImages/health/Mask Group 20@2x.png";
import HealthImg3 from "../../public/industriesImages/health/Mask Group 19@2x.png";

// Health Gird Images
import HealthGrid1 from "../../public/industriesImages/health/bigGrid/CM@2x.png";
import HealthGrid2 from "../../public/industriesImages/health/bigGrid/CM-1@2x.png";
import HealthGrid3 from "../../public/industriesImages/health/bigGrid/CM-2@2x.png";

// Health small Images
import HealthSmallGrid1 from "../../public/industriesImages/health/smallGrid/medical-banner-with-doctor-holding-tablet@2x.png";
import HealthSmallGrid2 from "../../public/industriesImages/health/smallGrid/front-view-doctor-holding-medical-element@2x.png";
import HealthSmallGrid3 from "../../public/industriesImages/health/smallGrid/hand-with-pulsating-heart@2x.png";
import HealthSmallGrid4 from "../../public/industriesImages/health/smallGrid/medical-banner-with-doctor-working-laptop@2x.png";
import HealthSmallGrid5 from "../../public/industriesImages/health/smallGrid/doctor-giving-presentation-team-interim-doctors@2x.png";
import HealthSmallGrid6 from "../../public/industriesImages/health/smallGrid/male-doctor-examining-patient@2x.png";


//Automotive
import AutomotiveBG from "../../public/industriesImages/Automotive/Auto@2x.png";
import AutomotiveImg1 from "../../public/industriesImages/Automotive/Mask Group 18@2x.png";
import AutomotiveImg2 from "../../public/industriesImages/Automotive/Mask Group 20@2x.png";
import AutomotiveImg3 from "../../public/industriesImages/Automotive/Mask Group 19@2x.png";

// Automotive Gird Images
import AutomotiveGrid1 from "../../public/industriesImages/Automotive/bigGrid/CM@2x.png";
import AutomotiveGrid2 from "../../public/industriesImages/Automotive/bigGrid/CM-1@2x.png";
import AutomotiveGrid3 from "../../public/industriesImages/Automotive/bigGrid/CM-2@2x.png";

// Automotive small Images
import AutomotiveSmallGrid1 from "../../public/industriesImages/Automotive/smallGrid/medium-shot-man-driving-car@2x.png";
import AutomotiveSmallGrid2 from "../../public/industriesImages/Automotive/smallGrid/demographic-census-concept-representation@2x.png";
import AutomotiveSmallGrid3 from "../../public/industriesImages/Automotive/smallGrid/saving-money-car-trade-car-cash@2x.png";
import AutomotiveSmallGrid4 from "../../public/industriesImages/Automotive/smallGrid/smart-car-interface-projection-hologram@2x.png";
import AutomotiveSmallGrid5 from "../../public/industriesImages/Automotive/smallGrid/driver-checking-stock-market-his-phone-while-car@2x.png";
import AutomotiveSmallGrid6 from "../../public/industriesImages/Automotive/smallGrid/young-handsome-business-man-car-showrrom@2x.png";

//Consumer
import ConsumerBG from "../../public/industriesImages/consumer/CG@2x.png";
import ConsumerImg1 from "../../public/industriesImages/consumer/Mask Group 18@2x.png";
import ConsumerImg2 from "../../public/industriesImages/consumer/Mask Group 20@2x.png";
import ConsumerImg3 from "../../public/industriesImages/consumer/Mask Group 19@2x.png";


// Consumer Gird Images
import ConsumerGrid1 from "../../public/industriesImages/consumer/bigGrid/CM@2x.png";
import ConsumerGrid2 from "../../public/industriesImages/consumer/bigGrid/CM-1@2x.png";
import ConsumerGrid3 from "../../public/industriesImages/consumer/bigGrid/CM-2@2x.png";


// Consumer small Images
import ConsumerSmallGrid1 from "../../public/industriesImages/consumer/smallGrid/young-smiling-man-buying-internet-holding-credit-card-paying-purchase-with-laptop-standing-blue-background@2x.png"
import ConsumerSmallGrid2 from "../../public/industriesImages/consumer/smallGrid/standard-quality-control-concept-m (1)@2x.png"
import ConsumerSmallGrid3 from "../../public/industriesImages/consumer/smallGrid/business-concept-with-graphic-holography@2x.png"
import ConsumerSmallGrid4 from "../../public/industriesImages/consumer/smallGrid/medium-shot-man-with-laptop@2x.png"
import ConsumerSmallGrid5 from "../../public/industriesImages/consumer/smallGrid/vehicles-laptop-supply-chain-representation@2x.png"
import ConsumerSmallGrid6 from "../../public/industriesImages/consumer/smallGrid/levitating-product-display-with-headphones@2x.png"



export const health = [
  {
    link: "/",
    title: "Health",
    description:
      "Improving access, experience and outcomes with tech + human ingenuity.",
    image: HealthBG,
    subContent: [
      {
        link: "/",
        title: "Transforming healthcare through technology",
        description:
          "Our Health solutions are designed to improve patient outcomes, reduce costs, and enhance the overall quality of care. Our team of experts works closely with healthcare providers to develop custom software solutions that address their unique needs and challenges.",
        image: [HealthImg1, HealthImg2, HealthImg3],
      },
    ],
    offerings: [
      {
        title: "Electronic Health Record (EHR) implementation",
        description:
          "Once an appropriate EHR system has been selected, a project team should be established to oversee the implementation process.",
        image: HealthGrid1,
      },
      {
        title: "Telemedicine",
        description:
          "Custom telemedicine platforms that make it easy to schedule appointments, share patient information, and provide care remotely..",
        image: HealthGrid2,
      },
      {
        title: "Data analytics",
        description:
          "Solutions that help them identify trends, predict patient outcomes, and make more accurate diagnoses.",
        image: HealthGrid3,
      },
    ],
    benefits: [
      {
        title: "Improved patient outcomes",
        image: HealthSmallGrid1,
      },
      {
        title: "Efficient cost savings",
        image: HealthSmallGrid2,
      },
      {
        title: "Enhanced quality of care",
        image: HealthSmallGrid3,
      },
      {
        title: "Streamlined workflows",
        image: HealthSmallGrid4,
      },
      {
        title: "Improved communication",
        image: HealthSmallGrid5,
      },
      {
        title: "Enhanced patient experience",
        image: HealthSmallGrid6,
      },
    ],
    footer: `Contact us today to learn more about our Health solutions and how we can help your organization achieve its goals.`,
  },
];

export const automotive = [
  {
    link: "/",
    title: "Automotive",
    description:
      "Discover how we’re helping automotive companies drive the mobility ecosystem forward.",
    image: AutomotiveBG,
    subContent: [
      {
        link: "/",
        title: "Driving innovation with cutting-edge technology",
        description:
          "Our Automotive solutions are designed to help car manufacturers and suppliers stay ahead of the competition. We work with leading automotive companies to develop custom software solutions that enhance the driving experience, improve safety, and reduce costs.",
        image: [AutomotiveImg1, AutomotiveImg2, AutomotiveImg3],
      },
    ],
    offerings: [
      {
        title: "Software development for connected cars",
        description:
          "Our connected car solutions include infotainment systems, vehicle tracking systems, predictive maintenance, and more.",
        image: AutomotiveGrid1,
      },
      {
        title: "Self-driving technology",
        description:
          "Our self-driving technology solutions make it easy for car manufacturers and suppliers to develop autonomous vehicles that are safe, reliable, and efficient.",
        image: AutomotiveGrid2,
      },
      {
        title: "Predictive maintenance",
        description:
          "We provide predictive maintenance solutions that identify potential issues before they become major problems.",
        image: AutomotiveGrid3,
      },
    ],
    benefits: [
      {
        title: "Enhanced driving experience",
        image: AutomotiveSmallGrid1,
      },
      {
        title: "Improved road safety",
        image: AutomotiveSmallGrid2,
      },
      {
        title: "Efficient cost savings",
        image: AutomotiveSmallGrid3,
      },
      {
        title: "Competitive advantage",
        image: AutomotiveSmallGrid4,
      },
      {
        title: "Data-driven insights",
        image: AutomotiveSmallGrid5,
      },
      {
        title: "Better-informed business decisions",
        image: AutomotiveSmallGrid6,
      },
    ],
    footer: `Ready to take your automotive company to the next level? We help you drive innovation and stay ahead of the curve.`,
  },
];

export const consumer = [
  {
    link: "/",
    title: "Consumer Goods",
    description:
      "Driving consumer goods innovation, technology transformation and personalized customer experiences.",
    image: ConsumerBG,
    subContent: [
      {
        link: "/",
        title: "Powering the future of retail with technology",
        description:
          "Our Consumer Goods solutions meet the demands of today's fast-paced digital marketplace. We work with leading retailers to develop custom software solutions that enhance the customer experience, streamline operations, and drive sales.",
        image: [ConsumerImg1, ConsumerImg2, ConsumerImg3],
      },
    ],
    offerings: [
      {
        title: "E-commerce platform development",
        description:
          "We help companies develop e-commerce platforms that enhance the customer experience, streamline operations, and drive sales.",
        image: ConsumerGrid1,
      },
      {
        title: "Mobile app development",
        description:
          "Our mobile app development solutions make it easy for retailers and consumer goods companies to connect with customers on the go.",
        image: ConsumerGrid2,
      },
      {
        title: "Data analytics",
        description:
          "We provide data analytics solutions that help them identify trends, predict customer behavior, and make more accurate forecasts.",
        image: ConsumerGrid3,
      },
    ],
    benefits: [
        {
          title: "Excel in customer experience",
          image: ConsumerSmallGrid1,
        },
        {
          title: "Streamlined operations",
          image: ConsumerSmallGrid2,
        },
        {
          title: "Increased goods sales",
          image: ConsumerSmallGrid3,
        },
        {
          title: "Inventory management",
          image: ConsumerSmallGrid4,
        },
        {
          title: "Supply chain optimization",
          image: ConsumerSmallGrid5,
        },
        {
          title: "Personalization of products",
          image: ConsumerSmallGrid6,
        },
      ],
      footer:"Are you looking to stay competitive in the digital marketplace and want your company to succeed? We are here for you."
  },
];
