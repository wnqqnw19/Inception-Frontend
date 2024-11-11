"use client";
import DropdownSection from "@/components/DropdownSection";
import PopUpModal from "@/components/PopUpModal";
import PreNextBtn from "@/components/PrevNextBtn";
import { useState } from "react";

const contentItem = [
  { name: "Music" },
  { name: "Art" },
  { name: "Writing" },
  { name: "Visual Art" },
];

const ContentCategoryPage = () => {
  const [isModalVisible, SetModalVisible] = useState(false);

  const handleNextClick = () => {
    SetModalVisible(true);
  };

  const handleModalClose = () => {
    SetModalVisible(false);
  };

  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      {isModalVisible && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white p-8 max-md mx-auto rounded-lg relative">
            <button
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
              onClick={handleModalClose}
            >
              x
            </button>
            <PopUpModal />
          </div>
        </div>
      )}
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:
          </p>{" "}
          <div className="flex items-center gap-2">
            <div className="w-[78px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
              Asset #1
            </div>
            <p className="text-[18px] font-normal leading-[24px]">
              2 Auctioned Single/Dual Stream{" "}
              <span className="font-bold text-[#F26423]">Music</span> Video
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-[400px] sm:w-[610px] lg:w-[808px] mx-auto gap-10">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold text-black text-center">
              Categorize the Video Content
            </p>
            <div className="border-[1px] rounded-2xl px-8 pb-8 border-[#cbd0d7]">
              <DropdownSection
                title="Arts (Copyrightable)"
                items={contentItem}
                initialVisibleItems={3}
              />
            </div>
          </div>
          <div className="flex justify-end pr-[160px] w-full">
            <PreNextBtn
              prevRouter="/auction/video-type"
              nextRouter="/auction/"
              onNext={handleNextClick}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCategoryPage;
