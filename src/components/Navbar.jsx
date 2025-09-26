import React from "react";

const Navbar = () => {
  return (
    <div className="w-full h-[78px] bg-white flex flex-row items-center border-2 border-amber-600 justify-between text-[16px]">
      <div className="border-2 border-amber-600 max-w-[300px] w-full flex justify-center">
        <h1 className="text-[24px] font-bold">CS — Ticket System</h1>
      </div>
      <div className="flex items-center border-2 border-amber-600 w-1/2 mr-[20px]">
        <ul className="flex flew-row border-2 border-amber-600 w-full justify-between items-center">
          <li>
            <a href="/">Home</a>
          </li>
          <li>
            <a href="/">FAQ</a>
          </li>
          <li>
            <a href="/">Changelog</a>
          </li>
          <li>
            <a href="/">Blog</a>
          </li>
          <li>
            <a href="/">Download</a>
          </li>
          <li>
            <a href="/">Contact</a>
          </li>
          <button className="p-[10px] rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold">
            + New Ticket
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
