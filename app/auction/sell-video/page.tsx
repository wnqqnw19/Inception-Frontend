"use client";

import PreNextBtn from "@/components/PrevNextBtn";
import Image from "next/image";
import IncreaseIcon from "@/app/assets/increase.svg";
import DecreaseIcon from "@/app/assets/decrease.svg";
import { useState } from "react";

const SellVideoCopiesPage = () => {
  const [quantity, setQuentity] = useState<number>(172);
  const handleIncrease = () => setQuentity(quantity + 1);
  const handleDecrease = () => setQuentity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="container pt-9 sm:pt-11 mx-auto relative z-50">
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
              <span className="font-bold text-[#F26423]">172</span> Auctioned
              Single/Dual Stream{" "}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[110px] lg:mt-[150px] gap-10">
          <div className="flex flex-col justify-center items-center sm:w-[610px] lg:w-[640px] px-2 mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-[70px] sm:mb-10 text-black text-center">
              <span className="font-normal text-[#000000B2]">(If yes)</span> How
              many copies of the video do you want to sell?
            </p>
            <div className="flex gap-[15px] sm:gap-[20px]">
              <Image
                src={DecreaseIcon}
                alt="Increase Icon"
                width={32}
                height={32}
                onClick={handleDecrease}
                className="cursor-pointer"
              />
              <div className="relative flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[76px] sm:w-[86px] h-[76px] sm:h-[86px] rounded-full">
                <div className="flex justify-center items-center bg-white text-black px-8 py-[10px] text-[20px] leading-[26px] font-bold rounded-full w-[70px] sm:w-[80px] h-[70px] sm:h-[80px]">
                  <span className="text-2xl leading-[38px] font-normal text-[#F26423]">
                    {quantity}
                  </span>
                </div>
              </div>
              <Image
                src={IncreaseIcon}
                alt="Increase Icon"
                width={32}
                height={32}
                className="cursor-pointer"
                onClick={handleIncrease}
              />
            </div>
          </div>
          <div className="flex justify-center items-center">
            <PreNextBtn
              prevRouter="/auction/auction-items"
              nextRouter="/auction/sell-video"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellVideoCopiesPage;
