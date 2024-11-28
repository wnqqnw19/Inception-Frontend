"use client";

import PreNextBtn from "@/components/PrevNextBtn";
import RadioButton from "@/components/ui/radio/RadioButton";
import { useState } from "react";

const CategorizeLiveCreationPage = () => {
  const [isLiveSelected, setIsLiveSelected] = useState(false);
  const handleClickLive = () => {
    setIsLiveSelected(!isLiveSelected);
  };
  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto relative z-40 px-6">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
          <p className="text-page-title text-center mb-4 md:mb-6">
            Set Bidding Preferences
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

          <div className="flex justify-end w-full">
            <PreNextBtn
              prevRouter="/auction/create/content-category"
              nextRouter="/auction/create/choose-auction-items"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorizeLiveCreationPage;
