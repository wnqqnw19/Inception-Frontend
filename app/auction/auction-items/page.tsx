"use client";

import PreNextBtn from "@/components/PrevNextBtn";
import QuestionsBtn from "@/components/QuestionsBtn";
import { useState } from "react";
import Image from "next/image";
import PlusIcon from "@/app/assets/plus.svg";
import CheckMarkIcon from "@/app/assets/check-mark.svg";

const AuctionItemsPage = () => {
  const [selectedRadioIndex, SetSelectedRadioIndex] = useState<number | null>(
    null
  );
  const [isComplete, SetIsCompleted] = useState<boolean>(false);

  const handleRadioChange = (index: number) => {
    if (selectedRadioIndex == index) {
      SetSelectedRadioIndex(null);
      SetIsCompleted(false);
    } else {
      SetSelectedRadioIndex(index);
      SetIsCompleted(false);
    }
  };

  const handleComplete = (completeStatus: boolean) => {
    SetIsCompleted(completeStatus);
  };

  const [auctionItems, setAuctionItems] = useState<string[]>([
    "Digital video collectibles from the live stream",
    "Copyright rights for the live stream video",
    "Asset(s) (physical or digital) created during the live stream",
    "File upload (before auction, like OpenSea)",
    "Unscalpable Tickets",
    "Text Based Asset",
  ]);

  const addAssest = () => {
    setAuctionItems((prevItems) => [...prevItems, "New Assets"]);
  };

  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-full mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
              Choose Items to Auction
            </p>
            <div className="flex flex-col gap-8">
              {auctionItems.map((item, index) => (
                <div key={index} className="flex flex-col gap-[10px]">
                  <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center w-full gap-2 md:gap-0">
                    <div
                      className="flex items-center gap-2"
                      onClick={() => handleRadioChange(index)}
                    >
                      {selectedRadioIndex === index ? (
                        <Image
                          src={CheckMarkIcon}
                          alt="Check Mark Icon"
                          width={24}
                          height={24}
                        />
                      ) : (
                        <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                      )}
                      <span className="text-[20px] font-normal leading-8">
                        {item}
                      </span>
                    </div>
                    <div className="flex justify-end items-end w-full md:w-auto">
                      <QuestionsBtn
                        onComplete={handleComplete}
                        isRadioSelected={selectedRadioIndex === index}
                      />
                    </div>
                  </div>
                  {/* Additional Information Section */}
                  {selectedRadioIndex === index && isComplete && (
                    <div className="md:w-[640px] md:h-[109px] rounded-2xl border-[1px] border-[#F2642350] bg-[#F2642315] px-[16px] py-[17px] gap-[10px] flex flex-col">
                      <div className="w-[78px] h-[25px] bg-[#F26423] rounded-[4px] text-white text-center">
                        Assets #{index + 1}
                      </div>
                      <p className="text-base leading-[21px] font-normal">
                        172 Auctioned Single/Dual Stream Video Digital Video
                        Collectibles Non-exclusive, transferrable Personal
                        License{" "}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end w-full items-center">
              <button
                onClick={addAssest}
                className="w-[162px] h-[40px] rounded-[4px] border-[1px] border-black text-[18px] leading-[26px] font-medium px-3 py-[7px] flex justify-center items-center"
              >
                <Image src={PlusIcon} alt="Plus Icon" width={20} height={20} />
                Add Asset
              </button>
              <PreNextBtn
                prevRouter="/auction/choose-sports"
                nextRouter="/auction/sell-video"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItemsPage;
