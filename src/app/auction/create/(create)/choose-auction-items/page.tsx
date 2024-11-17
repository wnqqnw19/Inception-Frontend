"use client";

import { useState } from "react";
import Image from "next/image";
import PreNextBtn from "@/components/PrevNextBtn";
import PlusIcon from "@/app/assets/images/creator/plus.svg";
import CheckMarkIcon from "@/app/assets/images/creator/check-mark.svg";
import Questions from "@/components/Questions";

const AuctionItemsPage = () => {
  const [selectedRadioIndex, SetSelectedRadioIndex] = useState<number | null>(
    null
  );
  const [isComplete, SetIsCompleted] = useState<boolean>(false);

  const handleRadioChange = (index: number) => {
    if (selectedRadioIndex === index) {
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

  const addAsset = () => {
    setAuctionItems((prevItems) => [...prevItems, "New Asset"]);
  };

  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto z-30 relative">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col w-full mx-auto">
            <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
              Choose Items to Auction
            </p>
            <div className="flex flex-col gap-4 md:gap-8">
              {auctionItems.map((item, index) => (
                <div key={index} className="flex flex-col gap-2 md:gap-[10px]">
                  <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center w-full gap-2 md:gap-0">
                    <div
                      className="flex items-center gap-2"
                      onClick={() => handleRadioChange(index)}
                    >
                      {selectedRadioIndex === index ? (
                        <Image
                          src={CheckMarkIcon}
                          alt="Check Mark Icon"
                          width={20}
                          height={20}
                          className="min-w-5 md:min-w-6"
                        />
                      ) : (
                        <div className="min-w-5 h-5 md:min-w-6 md:h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                      )}
                      <span className="text-base md:text-xl font-normal leading-5 md:leading-8">
                        {item}
                      </span>
                    </div>
                    <div className="flex justify-end items-end w-full md:w-auto">
                      <Questions
                        onComplete={handleComplete}
                        isRadioSelected={selectedRadioIndex === index}
                      />
                    </div>
                  </div>
                  {/* Additional Information Section */}
                  {selectedRadioIndex === index && isComplete && (
                    <div className="w-full md:w-[640px] rounded-2xl border border-[#F2642350] bg-[#F2642315] px-4 py-4 md:py-[17px] gap-2 md:gap-[10px] flex flex-col">
                      <div className="w-[72px] md:w-[78px] h-[24px] md:h-[25px] bg-[#F26423] rounded-[4px] text-white text-center text-sm md:text-base leading-5 md:leading-[21px]">
                        Assets #{index + 1}
                      </div>
                      <p className="text-sm md:text-base leading-[18px] md:leading-[21px] font-normal">
                        172 Auctioned Single/Dual Stream Video Digital Video
                        Collectibles Non-exclusive, transferrable Personal
                        License
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end w-full items-center gap-2">
              <button
                onClick={addAsset}
                className="w-[140px] md:w-[162px] h-[35px] md:h-[40px] rounded-[4px] border border-black text-sm md:text-[18px] leading-5 md:leading-[26px] font-medium px-3 py-[7px] flex justify-center items-center"
              >
                <Image src={PlusIcon} alt="Plus Icon" width={16} height={16} />
                <span className="sm:ml-2 text-[10px] sm:text-[18px] leading-[26px] font-medium">
                  Add Asset
                </span>
              </button>
              <PreNextBtn
                prevRouter="/auction/create/choose-sports"
                nextRouter="/auction/create/select-copies-amount"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItemsPage;
