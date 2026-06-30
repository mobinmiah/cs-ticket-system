import React from "react";
import "./CounterDisplay.css";
import bg from "../../assets/counter-bg.png"

const CounterDisplay = ({ count, resCount }) => {
  return (
    <div className="primary-width flex flex-col md:flex-row justify-between items-center gap-6 text-center pt-20">
      <div
        className="counter-bg-in-progress
 w-full py-20 rounded-2xl space-y-4 relative"
      >
        <div className="flex justify-between items-center absolute top-auto right-auto">
          <img src={bg} alt="" />
          <img className="rotate-180" src={bg} alt="" />
        </div>
        <p className="text-2xl text-white">In-Progress</p>
        <p className="text-6xl text-white font-semibold">{count}</p>
      </div>
      <div className="counter-bg-resolved w-full py-20 rounded-2xl space-y-4">
        <div className="flex justify-between items-center absolute top-auto right-auto">
          <img src={bg} alt="" />
          <img className="rotate-180" src={bg} alt="" />
        </div>
        <p className="text-2xl text-white">Resolved</p>
        <p className="text-6xl text-white font-semibold">{resCount}</p>
      </div>
    </div>
  );
};

export default CounterDisplay;
