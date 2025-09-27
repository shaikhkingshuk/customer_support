import React, { use, useState } from "react";
import Ticket from "./Ticket";
import TaskStatus from "./TaskStatus";
import ResolvedStatus from "./ResolvedStatus";
import vector1 from "../assets/vector1.png";
import vector2 from "../assets/vector2.png";

const Tickets = ({ fetchData }) => {
  const data = use(fetchData);
  const [mainData, setMainData] = useState(data);
  const [viewTickets, setViewTickets] = useState([]);
  const [resolvedStat, setResolvedStat] = useState([]);
  const [inProgress, setInProgress] = useState(0);
  const [taskResolved, setTaskResolved] = useState(0);

  const handleViewTickets = (data) => {
    const allTasks = [...viewTickets, data];
    setViewTickets(allTasks);
    setInProgress(inProgress + 1);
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
    setTaskResolved(taskResolved + 1);
    setInProgress(inProgress - 1);
  };
  return (
    <>
      <div className="flex flex-col">
        <div className="flex flex-col lg:flex-row gap-[25px] my-[80px]">
          <div className="h-[200px] sm:h-[250px] flex  flex-row justify-between items-center rounded-2xl w-full lg:w-1/2 bg-[linear-gradient(to_right,#632EE3,#9F62F2)] bg-cover">
            <img src={vector1} className="w-1/3 h-full"></img>
            <div className="w-1/3 flex flex-col justify-center items-center">
              <h1 className="text-[24px] text-white mb-[10px]">In-Progress</h1>
              <p className="text-[60px] font-semibold text-white">
                {inProgress}
              </p>
            </div>
            <img src={vector2} className="w-1/3 h-full"></img>
          </div>
          <div className="h-[200px] sm:h-[250px] flex  flex-row justify-between items-center rounded-2xl w-full lg:w-1/2 bg-[linear-gradient(to_right,#54CF68,#00827A)] bg-cover">
            <img src={vector1} className="w-1/3 h-full"></img>
            <div className="w-1/3 flex flex-col justify-center items-center">
              <h1 className="text-[24px] text-white mb-[10px]">Resolved</h1>
              <p className="text-[60px] font-semibold text-white">
                {taskResolved}
              </p>
            </div>
            <img src={vector2} className="w-1/3 h-full"></img>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-[40px]">
          <div className="w-full sm:w-3/5 lg:w-3/4 ">
            <h1 className="font-semibold text-[24px] text-black">
              Customer Tickets
            </h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-[10px] mt-[10px] ">
              {mainData.map((val) => (
                <Ticket
                  key={val.id}
                  data={val}
                  handleViewTickets={handleViewTickets}
                ></Ticket>
              ))}
            </div>
          </div>
          <div className="w-full sm:w-2/5 lg:w-1/4 ">
            <div>
              <h1 className="font-semibold text-[24px] text-black">
                Task status
              </h1>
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
              <h1 className="font-semibold text-[24px] text-black">
                Resolved Task
              </h1>
              <div>
                {<ResolvedStatus resolvedStat={resolvedStat}></ResolvedStatus>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Tickets;
