import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState } from "react";
/* This example requires Tailwind CSS v2.0+ */
import { Fragment, useRef } from "react";
import { Dialog, Transition } from "@headlessui/react";
// import { ExclamationIcon } from "@heroicons/react/outline";

function ApplyJob() {
  let backenURL = "https://fe-os-server.vercel.app/carriers";
  let otpLink = "https://fe-os-server.vercel.app/post/otptrigger";
  let postDetails = "https://fe-os-server.vercel.app/post/admin/jobappl";
  let otpValidate = "https://fe-os-server.vercel.app/post/otpvalidate";
  //query rule
  const router = useRouter();
  // console.log(router);
  // console.log(router.query.jobTitle);
  // Get the query parameter from the URL
  // const { keyword } = router.query;

  function handleChange(evt) {
    // console.log(state);
    const value =
      evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
    // console.log(evt.target);
    if (evt.target.name === "file") {
      setState({
        ...state,
        file: evt.target.files[0],
      });
    } else {
      setState({
        ...state,
        [evt.target.name]: value,
      });
    }
  }

  const [showError, setshowError] = useState(false);
  const [OTP, setOTP] = useState(null);
  const [emptyFields, setemptyFields] = useState("");
  const [state, setState] = useState({
    file: [],
    name: "",
    email: "",
    dob: "",
    totalExperience: "",
    degree: "",
    // clg:The New College
    // city:Chennai
    // state:Tamil Nadu
    // country:India
    // pincode:6000821
  });
  const onClickAction = (e) => {
    e.preventDefault();
    // console.log(state + "onclick triggered");
    setemptyFields("");
    // console.log(state.file);
    // console.log(typeof state.file);

    axios
      .post(otpValidate, {
        email: state.email,
        otp: OTP,
      })
      .then((res) => {
        const formData = new FormData();
        formData.append("name", state.name);
        formData.append("email", state.email);
        formData.append("dob", state.dob);
        formData.append("totalExperience", state.totalExperience);
        formData.append("file", state.file);
        // console.log(res)
        axios
          .post(postDetails, formData)
          .then((res) => {
            alert(res.data.message);
            // console.log("Res", res);
          })
          .catch((err) => {
            alert("Something went wrong:" + err.message);
            console.log("err", err);
          });
      })
      .catch(() => {
        setshowError(true);
      });
    setOTP(null);
    setOpen(false);
  };
  const otpAction = (e) => {
    e.preventDefault();
    let emptyField = [];
    let fields = Object.keys(state);
    for (let index = 0; index < fields.length; index++) {
      let a = fields[index];
      if (state[a] === "") {
        // console.log(state[fields[index]] + "isempty" + a);
        emptyField.push(a);
      } else if (a === "file" && state[a].length === 0) {
        // console.log(state[fields[index]] + "inside second if " + a);
        emptyField.push(a);
      }
    }
    console.log(emptyField.length + "checking");
    if (emptyField.length > 0) {
      setemptyFields(emptyField.toString());
      // console.log(emptyField);
      // console.log(emptyFields);
      setshowError(true);
    } else {
      // otpLink
      axios
        .post(otpLink, { email: state.email })
        .then((res) => {
          // console.log(res);
        })
        .catch((res) => {
          console.log(res);
        });
      // console.log("poted");
      setOpen(true);
    }
  };
  const [careerArrayLocal, setcareerArrayLocal] = useState([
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
        setcareerArrayLocal(response.data.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  // useEffect(() => {
  //   if (router?.query?.jobTitle !== undefined) {
  //     setState({
  //       ...state,
  //       name: router?.query?.jobTitle,
  //     });
  //     // console.log("jobTitle");
  //   } else {
  //     // console.log("NO - jobTitle");
  //   }
  // }, []);

  const [open, setOpen] = useState(false);
  const cancelButtonRef = useRef(null);

  let Inputstyles =
    "shadow appearance-none block rounded w-full py-2 px-3 inputFieldjob mb-3 leading-tight focus:outline-none focus:shadow-outline";

  return (
    <form
      // onSubmit={onClickAction}
      className="flex flex-col navbar_padding_x_axis pt-20"
    >
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Job Title :{" "}
        </label>
        <select
          className={Inputstyles + "col-span-3"}
          name="name"
          placeholder="name"
          value={state.name}
          onChange={handleChange}
        >
          <option value={"default"} defaultValue>
            -Choose Job-
          </option>
          {careerArrayLocal?.map((job, i) => {
            return (
              <option
                key={job.jobTitle || job?.id}
                id={job.jobTitle || job?.id}
                value={job?.jobTitle}
                name={job?.jobTitle}
              >
                {job?.jobTitle}
              </option>
            );
          })}
        </select>
      </div>
      {/* )} */}
      {/* {JSON.stringify(state?.name)} */}

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Email:{" "}
        </label>
        <input
          type="email"
          name="email"
          placeholder="email"
          className={Inputstyles + "col-span-3"}
          value={state.email}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Date of birth :{" "}
        </label>
        <input
          type="date"
          name="dob"
          placeholder="dob"
          className={Inputstyles}
          value={state.dob}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Experience :{" "}
        </label>
        <select
          className={Inputstyles}
          name="totalExperience"
          placeholder="totalExperience"
          value={state.totalExperience}
          onChange={handleChange}
        >
          <option value={"None"} defaultValue>
            -Choose-
          </option>
          <option value={"Fresher"}>Fresher</option>
          <option value={"1-3"}>1-3 Years</option>
          <option value={"3-5"}>3-5 Years</option>
          <option value={"5-7"}>5-7 Years</option>
          <option value={"7+"}>7+ Years</option>
        </select>
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Degree :{" "}
        </label>
        <input
          type="text"
          name="degree"
          placeholder="degree"
          className={Inputstyles}
          value={state.degree}
          onChange={handleChange}
          required={true}
        />
      </div>

      <div className="grid gap-4 grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
        <label htmlFor="email" className="col-span-1">
          Attach resume :{" "}
        </label>
        <input
          type="file"
          name="file"
          id="file"
          placeholder="file"
          className={Inputstyles}
          // value={state.file}
          onChange={handleChange}
        />
      </div>

      <div className="flex gap-9">
        <Link
          href={"/careers"}
          // onClick={onClickAction}
          className="p-2 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph bg-gradient-to-r from-[#BE1622] to-[#E30613]  md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3"
        >
          Go Back
        </Link>
        <button
          type="submit"
          onClick={otpAction}
          className="bg-blue-600 hover:bg-blue-700 p-2 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3"
        >
          Apply Now
        </button>

        {/* error message foe empty fields  */}
        <Transition.Root show={showError} as={Fragment}>
          <Dialog
            as="div"
            className="fixed z-10 inset-0 overflow-y-auto"
            initialFocus={cancelButtonRef}
            onClose={setOpen}
          >
            <div
              className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block
         sm:p-0"
            >
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Dialog.Overlay className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
              </Transition.Child>

              {/* This element is to trick the browser into centering the modal contents. */}
              <span
                className="hidden sm:inline-block sm:align-middle sm:h-screen"
                aria-hidden="true"
              >
                &#8203;
              </span>
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <div
                  className="inline-block align-bottom bg-white rounded-lg
               text-left 
            overflow-hidden shadow-xl 
            transform transition-all 
            sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
                >
                  <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <div className="sm:flex sm:items-start">
                      <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                        <Dialog.Title
                          as="h3"
                          className="text-lg leading-6 font-medium text-gray-900"
                        >
                          All fields are Mandatory
                        </Dialog.Title>
                        <div className="mt-2">
                          <div className="text-sm text-gray-500">
                            <br />
                            {emptyFields.length !== 0 && (
                              <p>
                                The fields {emptyFields} should not be empty!
                              </p>
                            )}
                            {emptyFields.length === 0 && (
                              <p>Please enter a Valid OTP</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 gap-4 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 p-2 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3"
                      onClick={() => setshowError(false)}
                    >
                      Ok
                    </button>
                  </div>
                </div>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Root>
        {/* Popup menu for OTP  */}
        <Transition.Root show={open} as={Fragment}>
          <Dialog
            as="div"
            className="fixed z-10 inset-0 overflow-y-auto"
            initialFocus={cancelButtonRef}
            onClose={setOpen}
          >
            <div
              className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block
         sm:p-0"
            >
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Dialog.Overlay className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
              </Transition.Child>

              {/* This element is to trick the browser into centering the modal contents. */}
              <span
                className="hidden sm:inline-block sm:align-middle sm:h-screen"
                aria-hidden="true"
              >
                &#8203;
              </span>
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
                enterTo="opacity-100 translate-y-0 sm:scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                leaveTo="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
              >
                <div
                  className="inline-block align-bottom bg-white rounded-lg
               text-left 
            overflow-hidden shadow-xl 
            transform transition-all 
            sm:my-8 sm:align-middle sm:max-w-lg sm:w-full"
                >
                  <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                    <div className="sm:flex sm:items-start">
                      <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                        <Dialog.Title
                          as="h3"
                          className="text-lg leading-6 font-medium text-gray-900"
                        >
                          OTP verification
                        </Dialog.Title>
                        <div className="mt-2">
                          <div className="text-sm text-gray-500">
                            <br />
                            <p>
                              {" "}
                              Please enter your OTP which was sent to your Email
                              address{" "}
                            </p>
                            <input
                              type="number"
                              name="OTP"
                              placeholder="OTP"
                              className={Inputstyles}
                              value={OTP}
                              onChange={(e) => {
                                setOTP(e.target.value);
                              }}
                            />
                            <p>
                              {" "}
                              Thank you for choosing FeOS. We wish you the best
                              of luck in your career!
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-gray-50 gap-4 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                    <button
                      type="button"
                      className="bg-blue-600 hover:bg-blue-700 p-2 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3"
                      onClick={onClickAction}
                      ref={cancelButtonRef}
                    >
                      Submit
                    </button>
                    <button
                      type="button"
                      className="p-2 px-3 mt-3 md:mt-5 rounded-full text-[#F2F1F1] text-size-paragraph bg-gradient-to-r from-[#BE1622] to-[#E30613]  md:px-5 md:py-2 md:w-auto xd:px-10 xd:py-3"
                      onClick={() => setOpen(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </Transition.Child>
            </div>
          </Dialog>
        </Transition.Root>
      </div>
    </form>
  );
}

export default ApplyJob;
