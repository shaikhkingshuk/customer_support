import React from "react";

const Status = ({ data }) => {
  console.log(data);
  return (
    <div className="h-[113px] w-[358px] bg-white flex flex-col justify-between items-center p-[15px] mb-[10px]">
      <h1>{data}</h1>
      <button className="h-[40px] w-[300px] rounded-3xl bg-green-500">
        {" "}
        abcd
      </button>
    </div>
  );
};

export default Status;
