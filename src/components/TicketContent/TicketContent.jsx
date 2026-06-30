import React, { use } from "react";
import Ticket from "../Ticket/Ticket";

const TicketContent = ({
  ticketPromise,
  count,
  setCount,
  removeTicket,
  inProgress,
  setInProgress,
  task,
  setTask,
  handleInProgress,
}) => {
  const tickets = use(ticketPromise);

  return (
    <div className="w-full  pt-20">
      <h2 className="font-semibold text-2xl text-[#34485A] mb-5">
        Customer Tickets
      </h2>
      <div className="space-y-4 md:grid grid-cols-2 gap-5">
        {tickets.map((ticket) => (
          <Ticket
            key={ticket.id}
            ticket={ticket}
            count={count}
            setCount={setCount}
            removeTicket={removeTicket}
            inProgress={inProgress}
            setInProgress={setInProgress}
            task={task}
            setTask={setTask}
            handleInProgress={handleInProgress}
          ></Ticket>
        ))}
      </div>
    </div>
  );
};

export default TicketContent;
