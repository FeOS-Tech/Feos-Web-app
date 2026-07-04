import Image from "next/image";
import React from "react";
// import ArrowEnable from "../../../public/imageAssets/ArrowEnable.svg";
import { HiArrowRight } from "react-icons/hi";

const Button = ({ text }) => {
  return (
    <button
      id="mainButton"
      className="flex mx-auto gap-1 px-9 group py-2 border-2 items-center justify-center bg-white border-solid border-primary rounded-[25px] text-size-button text-feosBlack hover:bg-gradient-to-r from-primary to-feosBlack hover:text-white hover:border-neutral-50"
    >
      <span className="text-size-card">{text}</span>
      <svg
        id="Arrow"
        xmlns="http://www.w3.org/2000/svg"
        // width="45.582"
        // height="36"
        fill="#000000"
        className="w-5 ml-1 group-hover:invert  group-hover:scale-x-125 transition-all delay-100 ease-in-out"
        viewBox="0 0 45.582 36"
      >
        <path
          id="Path_245"
          data-name="Path 245"
          d="M32.249,45.9a1.938,1.938,0,0,0,2.722,0L51.023,29.851a1.938,1.938,0,0,0,0-2.722L34.971,11.076A1.926,1.926,0,1,0,32.249,13.8L45.013,26.563H7.926a1.926,1.926,0,0,0,0,3.853H45.013L32.249,43.181A1.938,1.938,0,0,0,32.249,45.9Z"
          transform="translate(-6 -10.462)"
          fill-rule="evenodd"
        />
      </svg>
      {/* <img src="/Arrow.png" alt="" /> */}
    </button>
  );
};

export default Button;
