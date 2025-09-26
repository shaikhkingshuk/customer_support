import React from "react";
import Status from "./Status";
const TaskStatus = ({ viewTickets }) => {
  const totalTask = viewTickets.length;
  console.log(viewTickets);
  return (
    <div>
      {totalTask == 0 ? (
        <h1>Select a ticket to add to Task Status</h1>
      ) : (
        <div>
          {viewTickets.map((data) => (
            <Status key={data.id} data={data}></Status>
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskStatus;
