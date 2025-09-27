import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendarDays, faCircle } from "@fortawesome/free-solid-svg-icons";
import React, { useState } from "react";
import { toast } from "react-toastify";

const Ticket = ({ data, handleViewTickets }) => {
  const [dataStatus, setDataStatus] = useState(data.status);
  const ticketCardToast = () => toast.success(" In-Progress !");
  return (
    <div className="h-[148px] w-full sm:max-w-[513px] sm:w-full bg-white shadow-md rounded-sm">
      <div
        onClick={() => {
          setDataStatus("In-progress");
          if (dataStatus === "Open") {
            handleViewTickets(data);
            ticketCardToast();
          }
        }}
        className=" p-[15px] flex flex-col  justify-between h-full w-full "
      >
        <div className=" font-medium text-[18px] text-black flex flex-row justify-between items-center">
          <h1>{data.title}</h1>
          <button
            className={`p-[7px] px-[20px] ${
              dataStatus === "Open"
                ? "bg-[#B9F8CF] text-[#0B5E06]"
                : "bg-[#F8F3B9] text-[#9C7700]"
            }  rounded-4xl `}
          >
            <span
              className={`mr-[5px] ${
                dataStatus === "Open" ? " text-[#02A53B]" : " text-[#FEBB0C]"
              }  `}
            >
              <FontAwesomeIcon icon={faCircle} />
            </span>
            {dataStatus}
          </button>
        </div>
        <div className=" text-[16px] text-[#627382]">
          <p className="truncate">{data.description}</p>
        </div>
        <div className=" flex text-[14px] flex-row justify-between text-[#627382]">
          <div className="flex flex-row font-medium">
            <h1>#{data.id}</h1>
            <h1
              className={`ml-[10px]   ${
                data.priority === "HIGH"
                  ? "text-red-500"
                  : data.priority === "MEDIUM"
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
