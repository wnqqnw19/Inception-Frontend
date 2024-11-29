"use client";

import { useState } from "react";
import Image from "next/image";
import IncreaseIcon from "@/assets/images/creator/increase.svg";
import DecreaseIcon from "@/assets/images/creator/decrease.svg";

const SelectCopiesAmountSection = () => {
  const [quantity, setQuantity] = useState<number>(172);
  const handleIncrease = () => setQuantity(quantity + 1);
  const handleDecrease = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="flex flex-col justify-center items-center w-full sm:w-[400px] md:w-[610px] lg:w-[640px] px-2 mx-auto">
      <p className="text-32 mb-6 sm:mb-10 md:mb-[70px] text-black text-center">
        <span className="font-normal text-[#000000B2]">(If yes)</span> How many
        copies of the video do you want to sell?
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
            <span className="text-24 text-[#F26423]">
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
  );
};

export default SelectCopiesAmountSection;
