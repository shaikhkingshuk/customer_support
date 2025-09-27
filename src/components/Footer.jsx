import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faLinkedinIn,
  faFacebookF,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
const Footer = () => {
  return (
    <div className=" h-auto lg:h-[432px] w-full bg-black flex flex-col items-center justify-between mt-[80px]">
      <div className="w-6/7 flex flex-col  lg:flex-row justify-between mt-[80px] gap-[10px]">
        <div className="w-full lg:w-[350px]">
          <h1 className="font-medium text-[20px]">CS — Ticket System</h1>
          <p className="text-[#a1a1aa] mt-[16px]">
            CS – Ticket System is a smart support platform that helps companies
            manage customer issues in an organized way. It tracks tickets,
            assigns them to the right agents, and keeps customers updated until
            problems are solved. By making communication clear and quick, the
            system improves satisfaction and reduces response time.
          </p>
        </div>
        <div className="flex flex-col justify-around md:flex-row gap-[10px] flex-1 mb-[10px] md:mb-[0px]">
          <div className="flex flex-row w-full md:w-1/2 justify-between md:justify-around ">
            <div className="  w-1/2 flex flex-col items-start md:items-center ">
              <div>
                <h1 className="font-medium text-[20px]">Company</h1>
                <p className="text-[#a1a1aa] mt-[16px]">
                  <ul>
                    <li className="mt-[16px]">
                      <a href="/">About Us</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Our Mission</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Contact Saled</a>
                    </li>
                  </ul>
                </p>
              </div>
            </div>
            <div className="w-1/2 flex flex-col items-start md:items-center">
              <div>
                <h1 className="font-medium text-[20px]">Services</h1>
                <p className="text-[#a1a1aa]">
                  <ul>
                    <li className="mt-[16px]">
                      <a href="/">Products & Services</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Customer Stories</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Download Apps</a>
                    </li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
          <div className="flex flex-row w-full md:w-1/2 justify-between md:justify-around  ">
            <div className=" w-1/2 flex flex-col items-start md:items-center">
              <div>
                <h1 className="font-medium text-[20px]">Information</h1>
                <p className="text-[#a1a1aa]">
                  <ul>
                    <li className="mt-[16px]">
                      <a href="/">Privacy Policy</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Terms & Condition</a>
                    </li>
                    <li className="mt-[16px]">
                      <a href="/">Join Us</a>
                    </li>
                  </ul>
                </p>
              </div>
            </div>
            <div className="w-1/2 flex flex-col items-start md:items-center">
              <div>
                <h1 className="font-medium text-[20px]">Social Links</h1>
                <p className="text-[#a1a1aa]">
                  <ul>
                    <li className="mt-[16px]">
                      <span className="text-black font-bold bg-white rounded-full">
                        <FontAwesomeIcon icon={faXTwitter} />
                      </span>
                      <a href="/"> Twitter </a>
                    </li>
                    <li className="mt-[16px]">
                      <span className="text-black font-bold bg-white rounded-full">
                        <FontAwesomeIcon icon={faLinkedinIn} />
                      </span>
                      <a href="/"> LinkedIn</a>
                    </li>
                    <li className="mt-[16px]">
                      <span className="text-black font-bold bg-white rounded-full">
                        <FontAwesomeIcon icon={faFacebookF} />
                      </span>
                      <a href="/"> Facebook</a>
                    </li>
                    <li className="mt-[16px]">
                      <span className="text-black font-bold bg-white rounded-full">
                        <FontAwesomeIcon icon={faEnvelope} />
                      </span>
                      <a href="/"> Gmail</a>
                    </li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="h-[54px] border-t-2 border-grey w-6/7 flex justify-center items-end mb-[30px] text-[#fafafa]">
        © 2025 CS — Ticket System. All rights reserved.
      </div>
    </div>
  );
};

export default Footer;
