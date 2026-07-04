import axios from "axios";
import React from "react";
import { useState } from "react";

const NewsLetter = () => {
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }
  const submitNewsletter = () => {
    if (validEmail) {
      setloading(true);
      axios
        .post("https://fe-os-server.vercel.app/post/newsLetterSubscribe", {
          email: newsLetterMail,
        })
        .then(function (response) {
          // console.log(response);
          setsubscribeSuccess(true);
          setloading(false);
        })
        .catch(function (error) {
          setloading(true);
          console.log(error);
        });
    } else {
      setinvalidClick(true);
      setTimeout(() => {
        setinvalidClick(false);
      }, 800);
    }
  };
  const [newsLetterMail, setnewsLetterMail] = useState("");
  const [subscribeSuccess, setsubscribeSuccess] = useState(false);
  const [validEmail, setvalidEmail] = useState(false);
  const [loading, setloading] = useState(false);
  const [invalidClick, setinvalidClick] = useState(false);
  return (
    <div className="newsLetterBg py-0 pt-2 pb-[2px] home-t-margin">
      <div className="py-3 md:py-7 bg-[#E5E5E5] w-full flex flex-col md:flex-row navbar_padding_x_axis justify-between items-center">
        <div className="w-full flex flex-col items-center justify-center md:items-start text-left">
          <h1 className="font-bold text-size-title2">Be the First</h1>
          <p className="text-size-paragraph">
            Join our list for the updates <br className="hidden md:block" /> in
            the latest Technologies
          </p>
        </div>
        {loading ? (
          <div
            className="inline-block text-[#E30613] h-5 w-5 mr-20 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] text-danger motion-reduce:animate-[spin_1.5s_linear_infinite]"
            role="status"
          >
            <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
              Loading...
            </span>
          </div>
        ) : subscribeSuccess ? (
          <div>
            <span className="text-[#E30613] m-1 rounded-full font-semibold text-size-title2">
              Successfully Subscribed!
            </span>
          </div>
        ) : (
          <div className="block text-center md:flex items-center">
            {/* <div className="block text-center md:flex self-end items-center"> */}
            <input
              type="email"
              className={`rounded-[10px] h-6 md:w-48 xl:h-11 xl:w-64 xd:h-[72px] p-3 text-size-paragraph xd:w-80 focus:outline-1 m-1 ${
                validEmail ? "inputStyleSuccess" : ""
              }`}
              placeholder="Enter your email Id"
              value={newsLetterMail}
              onChange={(e) => {
                let mail = e.target.value;
                setnewsLetterMail(mail);
                setvalidEmail(isValidEmail(mail));
              }}
            />
            <button
              onClick={submitNewsletter}
              className={`${
                invalidClick && "animate-[wiggle_0.3s_ease-in-out_infinite]"
              } text-primary m-1 rounded-full md:hover:bg-primary md:hover:text-white font-semibold outline outline-[1.5px] outline-primary text-size-card px-4 py-2 transition-all delay-100`}
            >
              <span>Subscribe</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsLetter;
