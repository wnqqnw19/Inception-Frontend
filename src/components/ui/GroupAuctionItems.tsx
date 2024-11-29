"use client";

import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import AssetGroupRadioButton from "./radio/AssetGroupRadioButton";

const GroupAuctionItemsSection = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
      <p className="text-page-title text-center mb-4 md:mb-6">
        Set Bidding Preferences
      </p>

      <div className="flex flex-col w-full xl:w-[1140px] h-auto rounded-xl sm:rounded-2xl lg:px-[50px] xl:px-0">
        <div className="flex flex-col xl:flex-row gap-8">
            <AssetGroupRadioButton optionsCount={5}/>
          <SelectedAssetToAuctionItem />
        </div>
      </div>
    </div>
  );
};

export default GroupAuctionItemsSection;
