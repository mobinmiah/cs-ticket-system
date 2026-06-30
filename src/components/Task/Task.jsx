import React, { use } from "react";
import InProgress from "../InProgress/InProgress";
import ResolvedTask from "../ResolvedTask/ResolvedTask";

const Task = ({
  ticketPromise,
  count,
  setCount,
  resCount,
  setResCount,
  task,
  setTask,
  resolved,
  setResolved,
  inProgress,
  setInProgress,
  handleInProgress,
}) => {

  const tickets = use(ticketPromise);

  return (
    <div>
      <div className="pt-20">
        <h4 className="font-semibold text-2xl text-[#34485A] mb-5">
          Task Status
        </h4>
        {task ? (
          <div>
            <InProgress
              key={inProgress.id}
              ticket={inProgress}
              inProgress={inProgress}
              setInProgress={setInProgress}
              count={count}
              setCount={setCount}
              resCount={resCount}
              setResCount={setResCount}
              task={task}
              setTask={setTask}
              ResolvedTask={resolved}
              setResolved={setResolved}
              handleInProgress={handleInProgress}
            ></InProgress>
          </div>
        ) : (
          <p className="text-[#627382] ">
            Select a ticket to add to Task Status
          </p>
        )}
      </div>
      <div className="pt-20">
        <h4 className="font-semibold text-2xl text-[#34485A] mb-5">
          Resolved Task
        </h4>
        {resolved ? (
          <div>
            <ResolvedTask resolved={resolved}></ResolvedTask>
          </div>
        ) : (
          <p className="text-[#627382] ">No resolved tasks yet.</p>
        )}
      </div>
    </div>
  );
};

export default Task;
