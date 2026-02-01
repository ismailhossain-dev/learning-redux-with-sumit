import React from "react";
//amra ekane 2 hanlde +fol ta dekabo
const States = ({ totalCount }) => {
  return (
    <div className="p-4 h-40 flex flex-col items-center justify-center space-y-5 bg-white shadow">
      <div className="text-2xl font-semibold">Total count: {totalCount}</div>
    </div>
  );
};

export default States;
