import Link from "next/link";
import React from "react";

function JobCard({ country, state, jobTitle, sector }) {
  return (
    <div className="border-2 hover:shadow-xl  border-primary p-8 py-10 md:py-16 bg-[#E5E5E580] rounded-lg w-[242px] max-w-[290px] md:max-w-[350px] 2xl:max-w-[400px] md:w-[350px] h-[290px] md:h-[420px] lg:w-[350px] lg:h-[420px] 2xl:w-[400px] 2xl:md:h-[420px] m-auto">
      <p className="text-size-title2 md:mb-10 font-bold">
        {country} | {state}
      </p>
      <h2 className=" text-base md:text-size-title font-bold my-5 md:my-10">
        {jobTitle}
      </h2>
      <p className="text-size-title2 my-5 md:my-10">
        <span className="font-bold">Sector:</span>{" "}
        <span className="text-[#575756]">{sector}</span>
      </p>
      <Link
        href={{ pathname: "/careers/ApplyJob", query: { jobTitle:jobTitle } }}
      >
        <button className="rounded-full shadow-2xl bg-gradient-to-r from-[#BE1622] to-[#E30613] text-size-button text-white p-2 px-5">
          Apply now
        </button>
      </Link>
    </div>
  );
}

export default JobCard;
