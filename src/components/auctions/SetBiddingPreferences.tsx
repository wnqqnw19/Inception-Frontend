"use client";

import SetBiddingPreference from "@/components/ui/SetBiddingPreference";
import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import { useSelector } from "react-redux";
import { forwardRef, useRef } from "react";
import { toast } from "react-toastify";
import PreviousNextBtn from "../PreviousNextBtn";

interface SetBiddingPreferencesSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}
interface SetBiddingPreferenceSectionRefMethods {
  validateWallets: () => boolean;
  validateStartingBid: () => boolean;
  validateMinWinningBid: () => boolean;
  validateFee: () => boolean;
}

const SetBiddingPreferencesSection: React.FC<
  SetBiddingPreferencesSectionProps
> = ({ handleNextBtn, handlePrevBtn }) => {
  const assets = useSelector(
    (state: any) => state.auction?.selectedAssets || []
  );

  const setBiddingPreferenceSectionRef =
    useRef<SetBiddingPreferenceSectionRefMethods>(null);

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    let isValid = true;

    if (setBiddingPreferenceSectionRef.current) {
      const startingBidValid =
        setBiddingPreferenceSectionRef.current.validateStartingBid();
      const minWinningBidValid =
        setBiddingPreferenceSectionRef.current.validateMinWinningBid();

      const feeValid = setBiddingPreferenceSectionRef.current.validateFee();
      const walletValid =
        setBiddingPreferenceSectionRef.current.validateWallets();

      // if (!startingBidValid) {
      //   toast.error(`Asset ${index + 1}: The Starting Bid is invalid`);
      //   isValid = false;
      // }
      // if (!minWinningBidValid) {
      //   toast.error(`Asset ${index + 1}: The Minimum Winning Bid is invalid`);
      //   isValid = false;
      // }
      // if (!feeValid) {
      //   toast.error(`Asset ${index + 1}: The Fee is invalid`);
      //   isValid = false;
      // }
      // if (!walletValid) {
      //   toast.error(`Asset ${index + 1}: The Wallets are invalid`);
      //   isValid = false;
      // }
    }
    if (isValid) {
      handleNextBtn();
    }
  };

  return (
    <>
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
              <SetBiddingPreference ref={setBiddingPreferenceSectionRef} />
            </div>
          ))}
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};

export default SetBiddingPreferencesSection;
