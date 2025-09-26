import React from "react";

const ResolvedStatus = ({ resolvedStat }) => {
  //   console.log(resolvedStat);
  const totalResolvedTask = resolvedStat.length;
  return (
    <div>
      {totalResolvedTask == 0 ? (
        <h1 className="text-[#627382]">No resolved tasks yet</h1>
      ) : (
        <div className="mt-[10px]">
          {resolvedStat.map((data) => (
            <div
              key={data.id}
              className="mb-[10px] shadow-md h-[62px]  flex  rounded-sm bg-[#E0E7FF] "
            >
              <p className="flex p-[16px] items-center text-[18px] font-medium  ">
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
