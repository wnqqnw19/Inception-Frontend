"use client";

import { useState } from "react";
import Image from "next/image";
import PreNextBtn from "@/components/PrevNextBtn";
import IncreaseIcon from "@/app/assets/images/creator/increase.svg";
import DecreaseIcon from "@/app/assets/images/creator/decrease.svg";

const SelectCopiesofVideoAmountPage = () => {
  const [quantity, setQuantity] = useState<number>(172);
  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="container pt-6 sm:pt-9 md:pt-11 mx-auto relative z-50">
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
              <span className="font-bold text-[#F26423]">{quantity}</span>{" "}
              Auctioned Single/Dual Stream
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col justify-center items-center w-full sm:w-[400px] md:w-[610px] lg:w-[640px] px-2 mx-auto">
            <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 sm:mb-10 md:mb-[70px] text-black text-center">
              <span className="font-normal text-[#000000B2]">(If yes)</span> How
              many copies of the video do you want to sell?
            </p>
            <div className="flex gap-4 sm:gap-5 justify-center items-center">
              <Image
                src={DecreaseIcon}
                alt="Decrease Icon"
                width={28}
                height={28}
                onClick={handleDecrease}
                className="cursor-pointer w-8 h-8 md:w-10 md:h-10"
              />
              <div className="relative flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[68px] sm:w-[76px] md:w-[86px] h-[68px] sm:h-[76px] md:h-[86px] rounded-full">
                <div className="flex justify-center items-center bg-white text-black px-6 sm:px-8 py-2 text-lg md:text-xl leading-[24px] md:leading-[26px] font-bold rounded-full w-[60px] sm:w-[70px] md:w-[80px] h-[60px] sm:h-[70px] md:h-[80px]">
                  <span className="text-xl sm:text-2xl md:text-2xl leading-[30px] sm:leading-[38px] font-normal text-[#F26423]">
                    {quantity}
                  </span>
                </div>
              </div>
              <Image
                src={IncreaseIcon}
                alt="Increase Icon"
                width={28}
                height={28}
                onClick={handleIncrease}
                className="cursor-pointer w-8 h-8 md:w-10 md:h-10"
              />
            </div>
          </div>
          <div className="flex justify-center items-center">
            <PreNextBtn
              prevRouter="/auction/create/choose-auction-items"
              nextRouter="/auction/create/ownership"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectCopiesofVideoAmountPage;
