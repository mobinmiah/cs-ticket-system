import React from "react";

const Ticket = ({
  ticket,
  count,
  setCount,
  inProgress,
  setInProgress,
  setTask,
}) => {
  const { title, state, description, ticket_number, priority, owner, date } =
    ticket;

  const handleProgress = () => {
    const newCount = count + 1;
    setCount(newCount);
    setInProgress([...inProgress, ticket]);
    setTask(true);
  };

  return (
    <div
      onClick={() => {
        handleProgress();
        // handleRemove;
      }}
    >
      <div className="p-4 bg-white rounded-[10px] shadow-lg cursor-pointer">
        <div className=" space-y-4">
          <div className="md:flex justify-between items-center">
            <h3 className="font-Medium text-[1.125rem]">{title}</h3>
            <p
              className={`${
                state ? "bg-[#B9F8CF]" : "bg-[#F8F3B9]"
              } p-2.5 rounded-2xl content-center flex md:items-center gap-1.5 mt-1.5 text-center`}
            >
              <span
                className={`${state ? "text-[#02A53B]" : "text-[#FEBB0C]"}`}
              >
                <i className="fa-solid fa-circle "></i>
              </span>
              <span>{state ? "Open" : "In-Progress"}</span>
            </p>
          </div>
          <div>
            <p className="text-[#627382]">{description}</p>
          </div>
        </div>
        <div className="md:flex justify-between items-center mt-4">
          <div className="space-y-2 md:flex justify-between items-center gap-4">
            <p className="font-Medium text-[14px] text-[#627382]">
              {ticket_number}
            </p>
            <p
              className={`font-Medium text-[14px] ${
                priority === "High"
                  ? "text-[#F83044] font-bold"
                  : ticket.priority === "Medium"
                  ? "text-[#FEBB0C]"
                  : "text-[#02A53B]"
              }`}
            >
              {priority} Priority
            </p>
          </div>
          <div className="md:flex justify-between items-center gap-4 text-[14px] text-[#627382]">
            <p>{owner}</p>
            <p>🗓️{date}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Ticket;
