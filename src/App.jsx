import { Suspense } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Tickets from "./components/Tickets";
import Footer from "./components/Footer";
import { ToastContainer } from "react-toastify";

const fetchData = fetch("ticketdata.json").then((res) => res.json());

function App() {
  return (
    <>
      <ToastContainer />
      <div className="bg-[#FAFAFA]">
        <Navbar></Navbar>
        <div className="flex justify-center w-full ">
          <div className="lg:max-w-[1440px] w-full  px-[10px]">
            <Suspense fallback={<h1>Tickets are loading.....</h1>}>
              <Tickets fetchData={fetchData}></Tickets>
            </Suspense>
          </div>
        </div>
        <Footer></Footer>
      </div>
    </>
  );
}

export default App;
