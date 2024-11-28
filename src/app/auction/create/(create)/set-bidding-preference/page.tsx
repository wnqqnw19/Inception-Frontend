"use client";

import PreNextBtn from "@/components/PrevNextBtn";
import AssetSetBiddingPerference from "@/components/ui/AssetSetBiddingPerference";
import SetBiddingPreference from "@/components/ui/SetBiddingPreference";

const SetBiddingPreferencePage = () => {
  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto relative z-40 px-6">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4">
        <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
          <p className="text-page-title text-center mb-4 md:mb-6">
            Set Bidding Preferences
          </p>

          <div className="flex flex-col w-full xl:w-[1140px] h-auto rounded-xl sm:rounded-2xl lg:px-[50px] xl:px-0">
            <div className="flex flex-col xl:flex-row gap-8">
              <AssetSetBiddingPerference />
              <SetBiddingPreference />
            </div>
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

export default SetBiddingPreferencePage;
