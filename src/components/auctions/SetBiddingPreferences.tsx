"use client";

import SetBiddingPreference from "@/components/ui/SetBiddingPreference";
import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import { useSelector } from "react-redux";
import { forwardRef, useEffect, useRef, useState } from "react";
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

interface SelectedAsset {
  number: number;
  title: string;
  hashtag: boolean;
  labels: {
    text: string;
    isBorder: boolean;
    text_color: string;
  }[];
}

interface GroupedAsset {
  assetId: string;
  groupId: number;
}

interface MergedGroup {
  groupId: number;
  assets: SelectedAsset[];
}

const SetBiddingPreferencesSection: React.FC<
  SetBiddingPreferencesSectionProps
> = ({ handleNextBtn, handlePrevBtn }) => {
  const assets = useSelector(
    (state: any) => state.auction?.selectedAssets || []
  );
  const [sortedIds, setSortedIds] = useState<number[]>([]);
  const [mergedGroups, setMergedGroups] = useState<MergedGroup[]>([]);
  const groupedAssets = useSelector(
    (state: any) => state.groupAsset?.groupedAssets
  );

  const setBiddingPreferenceSectionRef =
    useRef<SetBiddingPreferenceSectionRefMethods>(null);

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  useEffect(() => {
    const mergedGroup: MergedGroup[] = groupedAssets.reduce(
      (acc: any, grouped: any) => {
        const asset = assets.find(
          (item: any) => item.number === parseInt(grouped.assetId)
        );
        if (asset) {
          let group = acc.find((g: any) => g.groupId === grouped.groupId);
          if (!group) {
            group = { groupId: grouped.groupId, assets: [] };
            acc.push(group);
          }
          group.assets.push(asset);
        }
        return acc;
      },
      [] as MergedGroup[]
    );
    setMergedGroups(mergedGroup);
    console.log({ mergedGroups });
  }, [assets, groupedAssets]);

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
          {mergedGroups.map((item: MergedGroup, index: number) => (
            <div
              key={index}
              className="flex flex-col xl:flex-row gap-2 sm:gap-5 my-3"
            >
              <div className="flex flex-col gap-2">
                {item.assets.map((asset: SelectedAsset, subindex: number) => (
                  <SelectedAssetToAuctionItem
                    key={subindex}
                    assetNumber={String(asset.number)}
                    title={asset.title}
                    labels={asset.labels}
                  />
                ))}
              </div>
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
