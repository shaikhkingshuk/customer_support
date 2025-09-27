import React from "react";
import { toast } from "react-toastify";

const Status = ({ data, handleStatus }) => {
  const ticketCardToast = () => toast.success(" Completed...");
  return (
    <div className="rounded-sm shadow-md h-[113px] w-full bg-white flex flex-col justify-between  p-[16px] mb-[10px]">
      <h1 className="text-[18px] text-black font-medium">{data.title}</h1>
      <button
        onClick={() => {
          handleStatus(data);
          ticketCardToast();
        }}
        className="px-[16px] py-[12px] w-full rounded-lg text-[16px] font-semibold text-white  bg-[#02A53B]"
      >
        Complete
      </button>
    </div>
  );
};

export default Status;
