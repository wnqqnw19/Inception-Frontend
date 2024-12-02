"use client";

import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";

import SelectedAssetToAuctionItem from "../ui/SelectedAssetToAuctionItem";
import AssetGroupRadioButton from "./radio/AssetGroupRadioButton";
import { useEffect, useState } from "react";
import PreviousNextBtn from "../PreviousNextBtn";
import { setAssetGroup } from "@/redux/slices/groupSlice";

interface GroupAuctionItemsSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const GroupAuctionItemsSection: React.FC<GroupAuctionItemsSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch();

  const assets = useSelector(
    (state: any) => state.auction?.selectedAssets || []
  );

  const [isVisible, setIsVisible] = useState<boolean[]>([]);
  const [optionsCount, setOptionCount] = useState(0);

  useEffect(() => {
    setIsVisible(assets.map(() => true));
    setOptionCount(assets.length);
  }, [assets]);

  const handleClose = (index: number) => {
    setIsVisible((prevState) => {
      const newState = [...prevState];
      newState[index] = false;
      return newState;
    });
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    handleNextBtn();
  };

  const visibleItemsCount = isVisible.filter((visible) => visible).length;

  const handleGroupChange = (assetId: string, groupId: number) => {
    dispatch(setAssetGroup({ assetId, groupId }));
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
        <p className="text-page-title text-center mb-4 md:mb-6">
          {visibleItemsCount > 0 ? "Group Auction Items" : "No Items To Group"}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 w-full xl:w-[1140px] h-auto rounded-xl sm:rounded-2xl lg:px-[50px] xl:px-0">
          {assets.map(
            (asset: any, index: number) =>
              isVisible[index] && (
                <div
                  key={index}
                  className="flex flex-row md:flex-col xl:flex-row gap-8"
                >
                  <AssetGroupRadioButton
                    optionsCount={optionsCount}
                    onClick={(groupId) => handleGroupChange(String(asset.number), groupId)}
                  />
                  <SelectedAssetToAuctionItem
                    assetNumber={String(asset.number)}
                    title={asset.title}
                    labels={asset.labels}
                    onClose={() => handleClose(index)}
                  />
                </div>
              )
          )}
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};

export default GroupAuctionItemsSection;
