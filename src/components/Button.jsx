import React from "react";

//button ja text leka hobe segola amra children hisabe pabo
const Button = ({ children, type, handler }) => {
  //button type danger hole style pabe

  const style =
    type === "danger"
      ? "bg-red-500 text-white px-3 py-2 rounded shadow"
      : "bg-blue-500 text-white px-3 py-2 rounded shadow";

  return (
    <button className={style} onClick={handler}>
      {children}
    </button>
  );
};

export default Button;
