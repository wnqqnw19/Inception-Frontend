"use client";

import culinary_art_styles from "@/data/culinary-art-styles";
import DropdownSection from "@/components/DropdownSection";
import PreNextBtn from "@/components/PrevNextBtn";
import { useState } from "react";

const CulinaryArtStylePage = () => {
  const [selectedItemTitle, setSelectedItemTitle] = useState<string | null>("");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleItemClick = (item: any) => {
    console.log(item);
    setSelectedItemTitle(item.title);
  };

  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-2 md:gap-[10px]">
          <p className="text-base md:text-[18px] leading-5 md:leading-[23px] font-normal">
            Your Selections:
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <div className="w-[72px] h-[24px] sm:w-[78px] sm:h-[25px] bg-[#F26423] rounded-[4px] px-2 py-[1px] sm:px-[6px] sm:py-[2px] text-white font-medium text-sm sm:text-base leading-5 sm:leading-[21px]">
              Asset #1
            </div>
            <p className="text-base md:text-[18px] font-normal leading-5 md:leading-6">
              2 Auctioned Single/Dual Stream Culinary Arts{" "}
              <span className="font-bold text-[#F26423]">Baking</span> Video
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
              Choose Culinary Art Style
            </p>
            <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
              <div className="divide-y divide-[#cbd0d7]">
                {culinary_art_styles.map((item, index) => (
                  <div key={index}>
                    <DropdownSection
                      title={item.genre}
                      hashtag={item.hashtag}
                      items={[]}
                      initialVisibleItems={4}
                      selectedItemTitle={selectedItemTitle ?? ""}
                      onItemClick={(item) => {
                        handleItemClick(item);
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end w-full">
              <PreNextBtn
                prevRouter="/auction/create/content-category"
                nextRouter="/auction/create/choose-auction-items"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CulinaryArtStylePage;
