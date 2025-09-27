import React from "react";

const ResolvedStatus = ({ resolvedStat }) => {
  //   console.log(resolvedStat);
  const totalResolvedTask = resolvedStat.length;
  return (
    <div>
      {totalResolvedTask == 0 ? (
        <h1 className="text-[#627382]">No resolved tasks yet</h1>
      ) : (
        <div className="mt-[10px] border-5 border-grey h-[300px] overflow-auto ">
          {resolvedStat.map((data) => (
            <div
              key={data.id}
              className="mb-[10px] shadow-md h-[62px] w-full flex  rounded-sm bg-[#E0E7FF]  "
            >
              <p className="text-black flex p-[16px] items-center text-[18px] font-medium  ">
                {data.title}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResolvedStatus;
