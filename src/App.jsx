import { Suspense } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Tickets from "./components/Tickets";

const fetchData = fetch("ticketdata.json").then((res) => res.json());

function App() {
  return (
    <>
      <div className="bg-[#FAFAFA]">
        <Navbar></Navbar>
        <div className="flex justify-center w-full border-8 border-amber-500">
          <div className="lg:max-w-[1440px] w-full border-2 border-red-600">
            <Suspense fallback={<h1>Tickets are loading.....</h1>}>
              <Tickets fetchData={fetchData}></Tickets>
            </Suspense>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
