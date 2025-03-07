"use client";

import DropdownSection from "@/components/ui/DropdownSection";
import sports_content_category from "@/data/sports-content-category";
import { setSubContent } from "@/redux/slices/auctionSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PreviousNextBtn from "../ui/PreviousNextBtn";

interface ChooseSportsSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const ChooseSportsSection: React.FC<ChooseSportsSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );

  const [selectedItemContent, setSelectedItemContent] = useState<string | null>(
    subContent[0]
  );

  const handleItemClick = (item: any) => {
    const selItem = sports_content_category.find(
      (iitem) => iitem.title === item.title
    );
    const selItemContent = [selItem?.options[item.item].name || ""];
    setSelectedItemContent(selItemContent[0]);
    dispatch(setSubContent(selItemContent));
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    if (selectedItemContent) {
      handleNextBtn();
    }
  };

  return (
    <>
      <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
        <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
          Choose Your Sports (Select Any One)
        </p>
        <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
          <div className="divide-y divide-[#cbd0d7]">
            {sports_content_category.map((category, index) => (
              <div key={index}>
                <DropdownSection
                  title={category.title}
                  hashtag=""
                  items={category.options.map((option) => ({
                    name: option.name,
                    hashtag: option.hashtag,
                    description: "",
                  }))}
                  initialVisibleItems={3}
                  selectedItemContent={selectedItemContent ?? ""}
                  onItemClick={(item) => {
                    handleItemClick(item);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
        disabled={!selectedItemContent}
      />
    </>
  );
};

export default ChooseSportsSection;
