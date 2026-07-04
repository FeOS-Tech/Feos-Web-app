import React from 'react'

const InsightsDropCard = ({title,description,CardImage}) => {
  return (
    <>
    <div className="group flex flex-col justify-center items-center rounded-lg w-60 2xs:w-72 md:w-80 m-auto bg-opacity-50">
      <div className="h-1/2 overflow-hidden rounded-t-lg">
        <img
          className="group-hover:scale-110 transform transition-all ease-in-out duration-300"
          src={CardImage}
        />
      </div>
      <div className="flex flex-col justify-center items-center bg-backGroundgrey bg-opacity-50 rounded-b-lg">
        <h1 className="w-fit font-bold mt-3 px-6 py-1.5 text-sm md:text-lg md:tracking-tighter text-primary border-b-[1.5px] border-b-[#575756]">
          {title}
        </h1>
       
        <p className="px-7 my-3 text-center text-feosBlack  text-base md:text-lg font-bold">
          {description}
        </p>
        <button className="p-2 mt-2 mb-6  rounded-full border-primary border-2 border-solid w-32 text-sm group-hover:bg-primary group-hover:text-white">
        Know more
      </button>
      </div>
      
    </div>
  </>
  )
}

export default InsightsDropCard