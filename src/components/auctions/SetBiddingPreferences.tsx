"use client";

import SetBiddingPreference from "@/components/ui/SetBiddingPreference";
import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import { useSelector } from "react-redux";
import { forwardRef } from "react";

const SetBiddingPreferencesSection = forwardRef((props, ref) => {
  const assets = useSelector(
    (state: any) => state.auction?.selectedAssets || []
  );

  return (
    <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
      <p className="text-page-title text-center mb-4 md:mb-6">
        Set Bidding Preferences
      </p>

      <div className="flex flex-col w-full xl:w-[1140px] h-auto rounded-xl sm:rounded-2xl lg:px-[50px] xl:px-0">
        {assets.map((asset: any, index: number) => (
          <div
            key={index}
            className="flex flex-col xl:flex-row gap-2 sm:gap-5 my-3"
          >
            <SelectedAssetToAuctionItem
              assetNumber={String(asset.number)}
              title={asset.title}
              labels={asset.labels}
            />
            <SetBiddingPreference ref={ref} />
          </div>
        ))}
      </div>
    </div>
  );
});

export default SetBiddingPreferencesSection;
