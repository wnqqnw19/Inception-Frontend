"use client";

import { useState } from "react";

type QuestionsBtnProps = {
  onComplete: (completeStatus: boolean) => void;
  isRadioSelected: boolean;
};

const QuestionsBtn: React.FC<QuestionsBtnProps> = ({
  onComplete,
  isRadioSelected,
}) => {
  const [isComplete, SetIsComplete] = useState(false);

  const handleClick = () => {
    if (isRadioSelected) {
      SetIsComplete((prevState) => !prevState);
      onComplete(!isComplete);
    }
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
