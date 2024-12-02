"use client";

import SetBiddingPreference from "@/components/ui/SetBiddingPreference";
import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import { useSelector } from "react-redux";
import { forwardRef, useRef } from "react";
import Image from "next/image";
import { toast } from "react-toastify";
import PreviousNextBtn from "../PreviousNextBtn";

interface SetBiddingPreferencesSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}
interface SetBiddingPreferenceSectionRefMethods {
  validateWallets: () => boolean;
  validateStaringBid: () => boolean;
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
    if (setBiddingPreferenceSectionRef.current) {
      const walletValid =
        setBiddingPreferenceSectionRef.current.validateWallets();
      const startingBidValid =
        setBiddingPreferenceSectionRef.current.validateStaringBid();
      const minWinningBidValid =
        setBiddingPreferenceSectionRef.current.validateMinWinningBid();

      const feeValid = setBiddingPreferenceSectionRef.current.validateFee();

      if (!startingBidValid) {
        toast.error("The Staring Bid is invalid");
      }
      if (!minWinningBidValid) {
        toast.error("The Minimum Winning Bid is invalid");
      }
      if (!feeValid) {
        toast.error("The Fee is invalid");
      }

      if (!walletValid) {
        toast.error("The Wallets is invalid");
      }
    } else {
    }
    handleNextBtn();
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
