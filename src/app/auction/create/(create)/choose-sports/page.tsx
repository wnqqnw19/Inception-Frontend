"use client";

import DropdownSection from "@/components/DropdownSection";
import PreNextBtn from "@/components/PrevNextBtn";
import sports_content_category from "@/data/sports-content-category";
import { setSubContent } from "@/redux/slices/auctionSlice";
import { AppDispatch } from "@/redux/store";
import { useState } from "react";
import { useDispatch } from "react-redux";

const ChooseSportsPage = () => {
  const [selectedItemTitle, setSelectedItemTitle] = useState<string | null>("");
  const dispatch = useDispatch<AppDispatch>()

  const handleItemClick = (item: any) => {
    const selItem = sports_content_category.find(
      (iitem) => iitem.title === item.title
    );
    const selItemContent = [selItem?.options[item.item].name || ''];
    dispatch(setSubContent(selItemContent));
    setSelectedItemTitle(item.title);
  };

  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto z-30 relative">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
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

export default ChooseSportsPage;
