"use client";

import OwnershipDropdown from "@/components/OwnershipDropdown";
import PreNextBtn from "@/components/PrevNextBtn";
import { useState } from "react";

const OwnershipPage = () => {
  const [ownership, setOwnership] = useState<string | null>(null);
  const [transferability, setTransferability] = useState<string | null>(null);

  const ownershipOptions = [{ name: "Exclusive" }, { name: "Non-Exclusive" }];

  const transferabilityOptions = [
    { name: "Non-transferable" },
    { name: "Transferable" },
  ];

  return (
    <div className="container pt-9 sm:pt-11 mx-auto z-30 relative">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:
          </p>{" "}
          <div className="flex items-center gap-2">
            <div className="w-[78px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
              Asset #1
            </div>
            <p className="text-base sm:text-[18px] font-normal leading-[24px]">
              <span className="font-bold text-[#F26423]">172 </span>
              Auctioned Single/Dual Stream Video Collectibles, non-exclusive,
              transferrable
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[40px] gap-10">
          <div className="flex flex-col w-full sm:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-[20px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
              Ownership and transferability for digital video collectibles
            </p>

            <div className="border-[1px] rounded-2xl px-8 pb-8 border-[#cbd0d7] mb-4">
              <div className="divide-y divide-[#cbd0d7]">
                <OwnershipDropdown
                  title="Ownership"
                  items={ownershipOptions}
                  onSelect={(selected) => setOwnership(selected)}
                />

                <OwnershipDropdown
                  title="Transferability"
                  items={transferabilityOptions}
                  onSelect={(selected) => setTransferability(selected)}
                />
              </div>
            </div>
            <div className="flex justify-end w-full -mt-[40px]">
              <PreNextBtn
                prevRouter="/auction/sell-video"
                nextRouter="/auction/1/bidder-view"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnershipPage;
