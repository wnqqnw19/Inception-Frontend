"use client";

import { useState } from "react";

const QuestionsBtn = () => {
  const [isComplete, SetIsComplete] = useState(false);

  const handleClick = () => {
    SetIsComplete((prevState) => !prevState);
  };

  return (
    <button
      onClick={handleClick}
      className={`w-[162px] h-[40px] px-3 py-[7px] rounded-[14px] border-2 text-white font-medium ${
        isComplete ? "bg-[#008A3F]" : "bg-[#C30000]"
      }`}
    >
      {isComplete ? "Complete/ Edit" : "Begin Questions"}
    </button>
  );
};

export default QuestionsBtn;
