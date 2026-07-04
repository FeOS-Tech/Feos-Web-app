import React from "react";
import { IoMdQuote } from "react-icons/io";
import quoteLeft from "./quote-left.svg";
import quoteRight from "./quote-right.svg";
import Image from "next/image";

const Quotation = ({ quote }) => {
  return (
    <main className="h-full px-4 sm:px-10 md:px-[180px] lg:px-0 ml-0 lg:ml-16 2xl:ml-28 xd:ml-[130px] flex items-center justify-center">
      <div className="relative py-10 lg:py-16 xd:py-24 px-6 lg:px-10 xd:px-12 text-size-title font-bold text-center rounded-tr-[100px] bg-footerBg shadow-lg">
        {quote}
        <div className="absolute iconCon -top-6 lg:-top-9 xd:-top-12 left-0">
          <Image
            src={quoteLeft}
            alt={"quoteLeft"}
            className="w-14 lg:w-20 xd:w-32 h-14 lg:h-20 xd:h-32"
          />
        </div>
        <div className="absolute iconCon -bottom-6 lg:-bottom-9 xd:-bottom-12 right-0">
          <Image
            src={quoteRight}
            alt={"quoteRight"}
            className="w-14 lg:w-20 xd:w-32 h-14 lg:h-20 xd:h-32"
          />
        </div>
      </div>
    </main>
  );
};

export default Quotation;
