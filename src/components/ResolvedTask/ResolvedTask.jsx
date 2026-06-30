import React from "react";

const ResolvedTask = ({ resolved }) => {

  return (
    <div className="shadow-lg bg-[#E0E7FF] px-4 py-5 mb-5">
      <h4 className="font-medium text-[1.125rem] text-[#001931]">
        {resolved.title}
      </h4>
    </div>
  );
};

export default ResolvedTask;
