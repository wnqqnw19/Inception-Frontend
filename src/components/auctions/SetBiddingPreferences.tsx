"use client";

import SetBiddingPreference from "@/components/ui/SetBiddingPreference";
import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import PreviousNextBtn from "../PreviousNextBtn";
import { addBiddingPreferences } from "@/redux/slices/auctionSlice";

interface SetBiddingPreferencesSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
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

interface MergedGroup {
  groupId: number;
  assets: SelectedAsset[];
}

const SetBiddingPreferencesSection: React.FC<
  SetBiddingPreferencesSectionProps
> = ({ handleNextBtn, handlePrevBtn }) => {
  const dispatch = useDispatch();

  const assets = useSelector(
    (state: any) => state.auction?.selectedAssets || []
  );
  const [mergedGroups, setMergedGroups] = useState<MergedGroup[]>([]);
  const groupedAssets = useSelector(
    (state: any) => state.groupAsset?.groupedAssets
  );

  const setBiddingPreferenceSectionRef = useRef<Array<any>>([]);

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
  }, [assets, groupedAssets]);

  const handleClickNextBtn = () => {
    let isValid = true;

    const groupPreferences: {
      groupId: number;
      preferences: {
        fee: string;
        startingBid: string;
        minWinnigBid: string;
        wallets: { address: string; percentage: number }[];
      };
    }[] = [];

    setBiddingPreferenceSectionRef.current.map((ref, index) => {
      if (ref) {
        console.log(ref);
        const startingBidValid = ref.validateStartingBid();
        const minWinningBidValid = ref.validateMinWinningBid();

        const feeValid = ref.validateFee();
        const walletValid = ref.validateWallets();

        // if (!startingBidValid) {
        //   toast.error(`The Starting Bid is invalid`);
        //   isValid = false;
        // }
        // if (!minWinningBidValid) {
        //   toast.error(`The Minimum Winning Bid is invalid`);
        //   isValid = false;
        // }
        // if (!feeValid) {
        //   toast.error(`The Fee is invalid`);
        //   isValid = false;
        // }
        // if (!walletValid) {
        //   toast.error(`The Wallets are invalid`);
        //   isValid = false;
        // }
        if (
          !startingBidValid ||
          !minWinningBidValid ||
          !feeValid ||
          !walletValid
        ) {
          isValid = false;
        }

        const values = ref.getValues();

        groupPreferences.push({
          groupId: index,
          preferences: values,
        });
      }
    });

    if (isValid) {
      groupPreferences.forEach(({ groupId, preferences }) => {
        dispatch(addBiddingPreferences({ groupId, preferences }));
      });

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
              <SetBiddingPreference
                ref={(el) => {
                  setBiddingPreferenceSectionRef.current[index] = el;
                }}
                groupId={index}
              />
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
