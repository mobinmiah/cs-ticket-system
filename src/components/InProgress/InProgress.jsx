import React from "react";
import Progressed from "../Progressed/Progressed";

const InProgress = ({
  ticket,
  resolved,
  setResolved,
  count,
  setCount,
  resCount,
  setResCount,
  handleInProgress,
}) => {
  // console.log(ticket)

  return (
    <div>
      {ticket.map((ticket) => (
        <Progressed
          key={ticket.id}
          ticket={ticket}
          handleInProgress={handleInProgress}
          count={count}
          setCount={setCount}
          resCount={resCount}
          setResCount={setResCount}
          resolved={resolved}
          setResolved={setResolved}
        ></Progressed>
      ))}
    </div>
  );
};

export default InProgress;
