import React, { use } from "react";
import Ticket from "./Ticket";

const Tickets = ({ fetchData }) => {
  const data = use(fetchData);
  //   console.log(data);
  return (
    <div className="grid grid-cols-2 gap-[10px]">
      {data.map((val) => (
        <Ticket data={val}></Ticket>
      ))}
    </div>
  );
};

export default Tickets;
