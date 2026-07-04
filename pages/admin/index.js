import axios from "axios";
import React, { useState } from "react";

function index() {
  let backenURL = "https://fe-os-server.vercel.app/post/admin/addCarriers";
  function handleChange(evt) {
    const value =
      evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
    setState({
      ...state,
      [evt.target.name]: value,
    });
  }
  const onClickAction = () => {
    if (state.password == "feosadmin") {
      setState({
        ...state,
        showPannel: true,
      });
    }
  };
  const submitJobData = () => {
    axios
      .post(backenURL, state)
      .then(function (response) {
        alert(response.data.message);
        // console.log(response);
        setState({
          ...state,
          country: "",
          state: "",
          jobTitle: "",
          sector: "",
          applyLink: "/",
          active: true,
        });
      })
      .catch(function (error) {
        alert(response.data);
        console.log(error);
      });
  };
  const deactivateJob = () => {
    setState({
      ...state,
      active: false,
    });
    axios
      .post(backenURL, state)
      .then(function (response) {
        alert(response.data.message);
        // console.log(response);
        setState({
          ...state,
          country: "",
          state: "",
          jobTitle: "",
          sector: "",
          applyLink: "/",
          active: true,
        });
      })
      .catch(function (error) {
        alert(response.data);
        console.log(error);
      });
  };
  const [state, setState] = useState({
    password: "",
    showPannel: false,
    // job data below
    country: "",
    state: "",
    jobTitle: "",
    sector: "",
    applyLink: "/",
    active: true,
  });
  return (
    <div className="text-center p-10">
      {state.showPannel ? (
        <div className="flex flex-col m-auto max-w-xs">
          <input
            type="text"
            name="country"
            placeholder="country"
            className="shadow appearance-none border border-fuchsia-700 block rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            value={state.country}
            onChange={handleChange}
          />
          <input
            type="text"
            name="state"
            placeholder="state"
            className="shadow appearance-none border border-fuchsia-700 block rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            value={state.state}
            onChange={handleChange}
          />
          <input
            type="text"
            name="jobTitle"
            placeholder="jobTitle"
            className="shadow appearance-none border border-fuchsia-700 block rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            value={state.jobTitle}
            onChange={handleChange}
          />
          <input
            type="text"
            name="sector"
            placeholder="sector"
            className="shadow appearance-none border border-fuchsia-700 block rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            value={state.sector}
            onChange={handleChange}
          />
          <input
            type="text"
            name="applyLink"
            placeholder="applyLink"
            className="shadow appearance-none border border-fuchsia-700 block rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
            value={state.applyLink}
            onChange={handleChange}
          />
          <button
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={submitJobData}
          >
            Submit
          </button>
          <button
            className="bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
            onClick={deactivateJob}
          >
            Deactivate existing application
          </button>
        </div>
      ) : (
        // before password
        <>
          <input
            type="password"
            name="password"
            placeholder="Enter the secret code"
            className="shadow appearance-none border border-red-500 rounded w-auto py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline "
            value={state.password}
            onChange={handleChange}
          />
          <br />
          <button
            type="submit"
            onClick={onClickAction}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline mt-5"
          >
            Go Ahead
          </button>
        </>
      )}
    </div>
  );
}

export default index;
