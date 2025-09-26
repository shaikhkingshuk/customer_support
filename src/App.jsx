import { Suspense } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Tickets from "./components/Tickets";

const fetchData = fetch("ticketdata.json").then((res) => res.json());

function App() {
  return (
    <>
      <div className="bg-amber-200">
        <Navbar></Navbar>
        <Suspense fallback={<h1>Tickets are loading.....</h1>}>
          <Tickets fetchData={fetchData}></Tickets>
        </Suspense>
      </div>
    </>
  );
}

export default App;
