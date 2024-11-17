"use client";

import OwnershipDropdown from "@/components/OnwershipDropdown";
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
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto relative z-30">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-2 md:gap-[10px]">
          <p className="text-base md:text-[18px] leading-5 md:leading-[23px] font-normal">
            Your Selections:
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
            <div className="w-[72px] md:w-[78px] h-[24px] md:h-[25px] bg-[#F26423] rounded-[4px] px-2 py-[1px] md:px-[6px] md:py-[2px] text-white font-medium text-sm md:text-base leading-5 md:leading-[21px]">
              Asset #1
            </div>
            <p className="text-base md:text-[18px] font-normal leading-5 md:leading-6">
              <span className="font-bold text-[#F26423]">172 </span>
              Auctioned Single/Dual Stream Video Collectibles, non-exclusive,
              transferable
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
              Ownership and transferability for digital video collectibles
            </p>

            <div className="border rounded-xl sm:rounded-2xl px-4 sm:px-8 pb-6 sm:pb-8 border-[#cbd0d7] mb-4">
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

            <div className="flex justify-end w-full -mt-8 md:-mt-[40px]">
              <PreNextBtn
                prevRouter="/auction/select-copies-amount"
                nextRouter="/auction/creator"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnershipPage;
