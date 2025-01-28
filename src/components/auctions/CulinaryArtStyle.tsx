"use client";

import { useState } from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { setSubContent } from "@/redux/slices/auctionSlice";
import culinary_art_styles from "@/data/culinary-art-styles";
import DropdownSection from "@/components/ui/DropdownSection";
import PreviousNextBtn from "../ui/PreviousNextBtn";

interface CulinaryArtStyleSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const CulinaryArtStyleSection: React.FC<CulinaryArtStyleSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const [selectedItemTitle, setSelectedItemTitle] = useState<string | null>("");
  const dispatch = useDispatch<AppDispatch>();

  const handleItemClick = (item: any) => {
    const selItem = culinary_art_styles.find(
      (iitem) => iitem.title === item.title
    );
    const selItemContent = [selItem?.options[item.item].name || ""];
    dispatch(setSubContent(selItemContent));
    setSelectedItemTitle(item.title);
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    if (selectedItemTitle) {
      handleNextBtn();
    }
  };

  return (
    <>
      <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
        <p className="text-36 mb-6 md:mb-10 text-black text-center">
          Choose Culinary Art Style
        </p>
        <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
          <div className="divide-y divide-[#cbd0d7]">
            {culinary_art_styles.map((category, index) => (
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
                  selectedItemTitle={selectedItemTitle ?? ""}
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
        disabled={!selectedItemTitle}
      />
    </>
  );
};

export default CulinaryArtStyleSection;
