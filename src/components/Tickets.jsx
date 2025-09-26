import React, { use, useState } from "react";
import Ticket from "./Ticket";
import TaskStatus from "./TaskStatus";

const Tickets = ({ fetchData }) => {
  const data = use(fetchData);
  const [mainData, setMainData] = useState(data);
  const [viewTickets, setViewTickets] = useState([]);
  const [viewStatus, setviewStatus] = useState([]);

  const handleViewTickets = (data) => {
    const allTasks = [...viewTickets, data];
    setViewTickets(allTasks);
  };
  const handleStatus = (statusData) => {
    // const allTasks = [...viewTickets, data.title];
    // setViewTickets(allTasks);
    const statusId = statusData.id;
    const updatedData = mainData.filter((val) => val.id !== statusId);
    setMainData(updatedData);
    const updatedStatus = viewTickets.filter((val) => val.id !== statusId);
    setViewTickets(updatedStatus);
    // console.log(statusId);
  };
  return (
    <>
      <div className="flex flex-row">
        <div className="w-3/4">
          <h1 className="font-semibold text-[24px]">Customer Tickets</h1>
          <div className="grid grid-cols-2 gap-[10px]">
            {mainData.map((val) => (
              <Ticket
                key={val.id}
                data={val}
                handleViewTickets={handleViewTickets}
              ></Ticket>
            ))}
          </div>
        </div>
        <div className="font-semibold text-[24px] w-1/4">
          <h1></h1>Task status
          <div>
            {
              <TaskStatus
                viewTickets={viewTickets}
                handleStatus={handleStatus}
              ></TaskStatus>
            }
          </div>
        </div>
      </div>
    </>
  );
};

export default Tickets;
