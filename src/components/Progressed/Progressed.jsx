import React from "react";

const Progressed = ({
  ticket,
  handleInProgress,
  count,
  setCount,
  resCount,
  setResCount,
  setResolved,
}) => {
  const handleComplete = () => {
    if (count < 1) {
      return;
    }

    const newCount = count - 1;
    setCount(newCount);

    const newResCount = resCount + 1;
    setResCount(newResCount);
    setResolved(true);
    handleInProgress(ticket);

    // console.log(ticket)
  };
  return (
    <div className="shadow-lg p-4 bg-white rounded-[10px] space-y-2 mb-5">
      <h4 className="font-medium text-[1.125rem]">{ticket.title}</h4>
      <button
        onClick={handleComplete}
        className="btn bg-[#02A53B] font-semibold text-white w-full px-4 py-3 rounded-[10px]"
      >
        Complete
      </button>
    </div>
  );
};

export default Progressed;
