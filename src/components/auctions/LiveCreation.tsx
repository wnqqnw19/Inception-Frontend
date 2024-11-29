"use client";
import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";

const LiveCreationSection = () => {
  const [isLiveSelected, setIsLiveSelected] = useState(false);
  const handleClickLive = () => {
    setIsLiveSelected(!isLiveSelected);
  };
  return (
    <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
      <p className="text-page-title text-center mb-4 md:mb-6">
        Categorize the Live Creation
      </p>

      <div className="flex flex-col w-full md:w-[808px] h-auto border border-[#01010133] rounded-xl sm:rounded-2xl px-8 py-8">
        <RadioButton
          label="Live"
          hashtag="#LiveCreation"
          description="(not yet copywritten)"
          isSelected={isLiveSelected}
          onClick={handleClickLive}
        />
      </div>
    </div>
  );
};

export default LiveCreationSection;
