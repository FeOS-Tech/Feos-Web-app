import Image from "next/image";
import React from "react";

function HeroSection({ src, mblSrc, alt, description, title }) {
  return (
    <div className="Hero-section relative">
      <Image className="hidden md:inline" src={src} alt={alt} loading="lazy" placeholder="blur" />
      <Image className="md:hidden" src={mblSrc} alt={alt} loading="lazy" placeholder="blur" />
      <div class="absolute flex flex-col md:gap-4 bottom-1/2 ml-8 md:ml-0 translate-y-1/2 left-[20%] -translate-x-[30%] xd:-translate-x-[20%] md:w-[50%] ">
        <h3 class="text-2xl md:text-size-bigTitle text-white font-bold">{title}</h3>
        <p class="mt-2 md:mt-0 text-[8px] md:text-size-title2 text-white">{description}</p>
      </div>
    </div>
  );
}

export default HeroSection;
