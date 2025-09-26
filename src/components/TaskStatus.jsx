import React from "react";
import Status from "./Status";
const TaskStatus = ({ viewTickets, handleStatus }) => {
  const totalTask = viewTickets.length;
  //   console.log(viewTickets);
  return (
    <div>
      {totalTask == 0 ? (
        <h1>Select a ticket to add to Task Status</h1>
      ) : (
        <div>
          {viewTickets.map((data) => (
            <Status
              key={data.id}
              data={data}
              handleStatus={handleStatus}
            ></Status>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskStatus;
