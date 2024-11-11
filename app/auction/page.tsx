'use client'

import Image from "next/image";
import Logo from "@/app/assets/footer_logo.svg";
import LogoRound from "@/app/assets/logoRound.svg";
import { useRouter } from "next/navigation";

const AuctionPage = () => {
  const router = useRouter();

  const handleNextPage = () => {
    router.push("/auction/video-type");
  };

  return (
    <div className="flex justify-center items-center w-full pt-[200px]">
      <div className="relative">
        {/* <Image
          src={LogoRound}
          alt="Logo Icon"
          className="w-[450px] sm:w-[530px] md:w-[580px] lg:w-[630px] h-[450px] sm:h-[530px] md:h-[580px] lg:h-[630px] opacity-[6%] fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0"
        /> */}
        <div className="flex flex-col gap-2 md:gap-5 lg:gap-6 items-center relative z-50">
          <Image
            src={Logo}
            alt="Logo"
            className="w-[260px] sm:w-[315px] h-[60px] sm:h-[80px]"
          />
          <div className="flex flex-col justify-center items-center text-center gap-3 sm:gap-5 md:gap-7 lg:gap-9">
            <p className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium leading-[80px] sm:leading-[94px] tracking-tighter">
              Create Auction
            </p>
            <p className="text-[20px] leading-8 font-bold">Step by Step</p>
            <button
              className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] w-[145px] sm:w-[156px] px-6 sm:px-8 py-[10px] sm:py-[14px] rounded-[100px] font-bold text-base leading-[26px]"
              onClick={handleNextPage}
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionPage;
