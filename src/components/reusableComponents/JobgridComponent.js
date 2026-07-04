import React, { useEffect, useState } from "react";
import JobCard from "./jobCard";
import axios from "axios";

function JobgridComponent() {
  let backenURL = "https://fe-os-server.vercel.app/carriers";
  const [careerArray, setCareerArray] = useState([
    {
      country: "Loading...",
      state: "Loading...",
      jobTitle: "Loading...",
      sector: "Loading...",
      applyLink: "/careers",
    },
    {
      country: "Loading...",
      state: "Loading...",
      jobTitle: "Loading...",
      sector: "Loading...",
      applyLink: "/careers",
    },
    {
      country: "Loading...",
      state: "Loading...",
      jobTitle: "Loading...",
      sector: "Loading...",
      applyLink: "/careers",
    },
  ]);
  useEffect(() => {
    axios
      .get(backenURL)
      .then(function (response) {
        setCareerArray(response.data.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);
  return (
    <div className="my-12 md:px-28">
      <div className="grid grid-cols-1 960px:grid-cols-2 xl:grid-cols-3 gap-10 md:gap-4 auto-cols-max">
        {careerArray.map((item) => (
          <JobCard
            country={item.country}
            state={item.state}
            jobTitle={item.jobTitle}
            sector={item.sector}
          />
        ))}
      </div>
    </div>
  );
}

export default JobgridComponent;
