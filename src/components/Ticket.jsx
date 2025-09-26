import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faCircle } from "@fortawesome/free-solid-svg-icons";
import React, { useState } from "react";

const Ticket = ({ data, handleViewTickets }) => {
  //   console.log(handleViewTickets);
  const [dataStatus, setDataStatus] = useState(data.status);
  return (
    <div className="h-[148px] w-[513px] bg-white ">
      <div
        onClick={() => {
          setDataStatus("In-progress");
          if (dataStatus === "Open") {
            handleViewTickets(data);
          }
        }}
        className=" p-[15px] flex flex-col border-2 justify-between border-amber-500 h-full w-full"
      >
        <div className="border-2 border-amber-500 font-medium text-[18px] flex flex-row justify-between items-center">
          <h1>{data.title}</h1>
          <button className="p-[7px] px-[20px] bg-[#B9F8CF] rounded-4xl text-[#0B5E06]">
            <span className="mr-[5px]">
              <FontAwesomeIcon icon={faCircle} />
            </span>
            {dataStatus}
          </button>
        </div>
        <div className="border-2 border-amber-500 text-[16px] text-[#627382]">
          <p>{data.description}</p>
        </div>
        <div className="border-2 border-amber-500 flex flex-row justify-between text-[#627382]">
          <div className="flex flex-row">
            <h1>#{data.id}</h1>
            <h1
              className={`ml-[10px] font-bold ${
                data.priority === "High"
                  ? "text-red-500"
                  : data.priority === "Medium"
                  ? "text-yellow-500"
                  : "text-green-500"
              }`}
            >
              {data.priority}
            </h1>
          </div>
          <div className="flex flex-row ">
            <h1 className="mr-[10px]">{data.customer}</h1>
            <span className="mr-[10px]">
              <FontAwesomeIcon icon={faCalendarDays} />
            </span>
            <h1>{data.createdAt}</h1>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
