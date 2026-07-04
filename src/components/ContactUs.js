import React, { useEffect, useState } from "react";
import { IoIosSend } from "react-icons/io";
import Image from "next/image";
import MailBanner from "../../public/ConatctFormAssests/ContactBg.png";
import axios from "axios";

const ContactUs = ({ title, subtitle }) => {
  const [formDetails, setFormDetails] = useState({
    name: "",
    email: "",
    description: "",
  });

  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }
  const [validForm, setvalidForm] = useState({
    name: null,
    email: null,
    description: null,
  });

  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [invalidClick, setinvalidClick] = useState(false);

  //onchange handler
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormDetails((prev) => {
      return { ...prev, [name]: value };
    });
  };
  useEffect(() => {
    const { name, email, description } = formDetails;
    setvalidForm({
      name: name.length >= 3,
      email: isValidEmail(email),
      description: description.length >= 5,
    });
    // console.log(validForm)
  }, [formDetails]);
  return (
    <div className="my-[50px] md:my-14 md:mt-56 lg:my-20 flex flex-col items-center home-tb-margin">
      {/* Title */}
      <section className="px-[52px] w-full flex flex-col items-center justify-center gap-y-1 lg:gap-y-2">
        <div className="text-primary text-size-title2 font-medium tracking-[4px]">
          {title}
        </div>
        <div className="mb-6 md:mb-8 text-2xl md:text-size-title text-center text-feosBlack font-semibold md:font-bold tracking-tight md:tracking-normal">
          {/* {Mobile Only} */}
          <p className="max-w-[250px] my-4">{subtitle}</p>
        </div>
      </section>
      {/* {Form} */}
      <section className="w-fit 3xl:w-[1200px] 2xs:mx-[52px] pt-[25px] lg:py-9 xl:py-[50px] mx-4 2xl:mx-auto rounded-[10px] flex bg-gradient-to-b from-[#800020] to-[#E3061380] bg-cover shadow-2xl">
        <section className="hidden px-12 3xl:px-0 lg:flex w-full h-full justify-center items-center  ">
          <Image
            src={MailBanner}
            className="w-[400px] 3xl:w-[430px]"
            alt="mailBanner"
          ></Image>
        </section>
        <section className="lg:w-full lg:pr-12 flex-shrink">
          <div className="pb-[25px] mx-4 3xl:pb-[45px] text-normal text-center lg:text-start text-size-title2 text-textLightGrey">
            Send us your Enquiry
          </div>
          <div>
            <section
              className={`mx-4 3xl:pr-12 flex flex-col items-center gap-y-[25px] 3xl:gap-y-[34px] `}
            >
              {/* Name */}
              <input
                type="text"
                name="name"
                placeholder="Full Name Here"
                className={`inputField ${
                  validForm.name == null
                    ? ""
                    : validForm.name
                    ? "inputStyleSuccess"
                    : "inputStyleError"
                }`}
                required
                onChange={handleFormChange}
              />
              {/* Phone no/ Email ID */}
              <input
                type="text"
                name="email"
                placeholder="Email ID"
                className={`inputField ${
                  validForm.name == null
                    ? ""
                    : validForm.email
                    ? "inputStyleSuccess"
                    : "inputStyleError"
                }`}
                required
                onChange={handleFormChange}
              />
              {/* Message US*/}
              <textarea
                rows={5}
                cols={20}
                name="description"
                required
                placeholder="Message Us"
                className={`inputField resize-none placeholder-middle ${
                  validForm.name == null
                    ? ""
                    : validForm.description
                    ? "inputStyleSuccess"
                    : "inputStyleError"
                }`}
                onChange={handleFormChange}
              ></textarea>
              {/* {Submit Button} */}
              <button
                disabled={loading}
                className={`sendBtn mb-6 lg:mb-0 ${
                  invalidClick
                    ? "animate-[wiggle_0.3s_ease-in-out_infinite]"
                    : ""
                }`}
                onClick={() => {
                  const { name, email, description } = validForm;
                  if (name && email && description) {
                    setLoading(true);
                    axios
                      .post(
                        "https://fe-os-server.vercel.app/post/news",
                        formDetails
                      )
                      .then(function (response) {
                        // console.log(response);
                        setFormDetails({
                          name: "",
                          email: "",
                          description: "",
                        });
                        setError(false);
                        setLoading(false);
                      })
                      .catch(function (error) {
                        console.log(error);
                        setLoading(false);
                        setError(true);
                      });
                  } else {
                    setinvalidClick(true);
                    setTimeout(() => {
                      setinvalidClick(false);
                    }, 800);
                  }
                }}
              >
                {error ? "Something is wrong" : "Send"}
                {loading ? (
                  <div
                    className="inline-block h-5 w-5 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] text-danger motion-reduce:animate-[spin_1.5s_linear_infinite]"
                    role="status"
                  >
                    <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                      Loading...
                    </span>
                  </div>
                ) : error ? null : (
                  <span className="inline-flex">
                    <IoIosSend className="SendIcon" />
                  </span>
                )}
              </button>
              {/* {JSON.stringify(validForm)} */}
            </section>
          </div>
        </section>
      </section>
    </div>
  );
};

export default ContactUs;
