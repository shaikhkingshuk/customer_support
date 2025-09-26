import React, { use, useState } from "react";
import Ticket from "./Ticket";
import TaskStatus from "./TaskStatus";
import ResolvedStatus from "./ResolvedStatus";

const Tickets = ({ fetchData }) => {
  const data = use(fetchData);
  const [mainData, setMainData] = useState(data);
  const [viewTickets, setViewTickets] = useState([]);
  const [resolvedStat, setResolvedStat] = useState([]);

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
    //  setResolvedStat(...resolvedStat, statusData);
    setResolvedStat([...resolvedStat, statusData]);
  };
  return (
    <>
      <div className="flex flex-row">
        <div className="w-3/4">
          <h1 className="font-semibold text-[24px]">Customer Tickets</h1>
          <div className="grid grid-cols-2 gap-[10px] mt-[10px]">
            {mainData.map((val) => (
              <Ticket
                key={val.id}
                data={val}
                handleViewTickets={handleViewTickets}
              ></Ticket>
            ))}
          </div>
        </div>
        <div className="w-1/4">
          <div>
            <h1 className="font-semibold text-[24px]">Task status</h1>
            <div>
              {
                <TaskStatus
                  viewTickets={viewTickets}
                  handleStatus={handleStatus}
                ></TaskStatus>
              }
            </div>
          </div>
          <div className="mt-[30px]">
            <h1 className="font-semibold text-[24px]">Resolved Task</h1>
            <div>
              {<ResolvedStatus resolvedStat={resolvedStat}></ResolvedStatus>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tickets;
