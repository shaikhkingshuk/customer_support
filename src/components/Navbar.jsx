import React from "react";

const Navbar = () => {
  return (
    <div className="navbar bg-white text-black shadow-sm flex justify-between">
      <div className="navbar-start">
        <div className="dropdown ">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-white rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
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
          </ul>
        </div>
        <p className=" text-[24px] font-bold lg:ml-[10px] ">
          <span className="hidden sm:inline">CS — </span>Ticket System
        </p>
      </div>
      <div className="flex flex-row items-center ">
        <div className=" w-[450px]  navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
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
          </ul>
        </div>
        <div className=" mr-[15px]">
          <button className="btn border-none p-[10px] text-white w-[120px] rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold">
            + New Ticket
          </button>
        </div>
      </div>
    </div>
    // <div className="w-full h-[78px] bg-white flex flex-row items-center border-2 border-amber-600 justify-between text-[16px]">
    //   <div className="border-2 border-amber-600 max-w-[300px] w-full flex justify-center">
    //     <h1 className="text-[24px] font-bold">CS — Ticket System</h1>
    //   </div>
    //   <div className="flex items-center border-2 border-amber-600 w-1/2 mr-[20px]">
    //     <ul className="flex flew-row border-2 border-amber-600 w-full justify-between items-center">
    // <li>
    //   <a href="/">Home</a>
    // </li>
    // <li>
    //   <a href="/">FAQ</a>
    // </li>
    // <li>
    //   <a href="/">Changelog</a>
    // </li>
    // <li>
    //   <a href="/">Blog</a>
    // </li>
    // <li>
    //   <a href="/">Download</a>
    // </li>
    // <li>
    //   <a href="/">Contact</a>
    // </li>
    // <button className="p-[10px] rounded-lg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold">
    //   + New Ticket
    // </button>
    //     </ul>
    //   </div>
    // </div>
  );
};

export default Navbar;
