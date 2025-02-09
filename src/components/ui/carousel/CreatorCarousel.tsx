"use client";

import { useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import PinIcon from "@/assets/images/creator/pin.svg";
import VideoIcon from "@/assets/images/creator/video.svg";

type newGroup = {
  groupId: number;
  price: string;
  priceUnit: string;
  asset: { id: number }[];
  pinned?: boolean;
};
type Assets = {
  auctionId: number;
  live_duration: number;
  bidding_duration: {
    value: number;
    unit: string;
  };
  groups: newGroup[];
};

interface CreatorCarouselProps {
  auctionAssets: Assets[];
}
const CreatorAssetCarousel = ({ auctionAssets }: CreatorCarouselProps) => {
  console.log({ auctionAssets });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [auctionAssetsState, setAuctionAssets] = useState(auctionAssets);
  const totalItems = auctionAssets.reduce(
    (acc, auction) => acc + auction.groups.length,
    0
  );

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const togglePin = (auctionId: number, groupId: number) => {
    setAuctionAssets((prevAssets) =>
      prevAssets.map((auction) =>
        auction.auctionId === auctionId
          ? {
              ...auction,
              groups: auction.groups.map((group) =>
                group.groupId === groupId
                  ? { ...group, pinned: !group.pinned }
                  : group
              ),
            }
          : auction
      )
    );
  };

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out gap-2"
        style={{
          transform: `translateX(-${(currentIndex / totalItems) * 100}%)`,
        }}
      >
        {auctionAssetsState.map((auction) =>
          auction.groups.map((group) => (
            <div
              key={group.groupId}
              className="flex flex-col w-full sm:w-[434px] relative bg-white rounded-2xl px-4 py-5 gap-[18px] flex-shrink-0 border border-gray-300 z-20"
            >
              <div className="flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center z-30">
                <button
                  onClick={() => togglePin(auction.auctionId, group.groupId)}
                  title="Pin this item"
                >
                  <Image
                    src={PinIcon}
                    alt="Pin"
                    width={16}
                    height={16}
                    className={`${group.pinned ? "opacity-100" : "opacity-50"}`}
                  />
                </button>
              </div>

              <div className="flex flex-row justify-between gap-[21px]">
                <div className="flex gap-3">
                  <Image
                    src={VideoIcon}
                    alt="Video Image"
                    width={32}
                    height={32}
                  />
                  <div>
                    <p className="text-base font-semibold leading-[21px]">
                      Inception Video
                    </p>
                    <a
                      href="#"
                      className="text-xs font-normal leading-[18px] text-[#2700C1] underline decoration-2"
                    >
                      Standard Personal Right
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                    {group.price}{" "}
                  </p>
                  <p className="text-2xl font-medium">
                    {group.priceUnit?.toLowerCase()}
                  </p>
                </div>
              </div>

              <div className="flex justify-between gap-2">
                <div className="flex flex-col justify-center items-start sm:items-center">
                  <span className="flex items-center gap-1 text-[#51D623]">
                    <p className="text-base sm:text-[22px] leading-[33px] font-semibold ">
                      {" "}
                      {group.price}
                    </p>
                    <p className="text-xl font-medium">
                      {group.priceUnit?.toLowerCase()}
                    </p>
                  </span>
                  <span className="text-xs leading-[13px] font-semibold text-[#51D623]">
                    Highest Bid
                  </span>
                </div>

                <div className="flex flex-col justify-center items-start sm:items-center">
                  <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                    100
                  </span>
                  <span className="text-xs leading-[13px] font-semibold text-[#707070]">
                    No. of Biddings
                  </span>
                </div>

                <div className="flex flex-col justify-center items-start sm:items-center">
                  <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                    90
                  </span>
                  <span className="text-xs leading-[13px] font-semibold text-[#707070]">
                    Available Bid
                  </span>
                </div>

                <div className="flex flex-col justify-center items-start sm:items-center">
                  <span className="flex items-center gap-1 text-[#F70000]">
                    <p className="text-base sm:text-[22px] leading-[33px] font-semibold ">
                      {" "}
                      {group.price}
                    </p>
                    <p className="text-xl font-medium">
                      {group.priceUnit?.toLowerCase()}
                    </p>
                  </span>
                  <span className="text-xs leading-[13px] font-semibold text-[#F70000]">
                    Lowest Bid
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={prevSlide}
        disabled={currentIndex === 0}
        className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === 0
            ? "bg-gray-200 cursor-not-allowed"
            : "bg-[#0000000A] hover:bg-gray-300"
        }`}
      >
        <Image src={PreviousIcon} alt="Previous Icon" width={8} height={14} />
      </button>

      <button
        onClick={nextSlide}
        disabled={currentIndex === totalItems - 1}
        className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === totalItems - 1
            ? "bg-gray-200 cursor-not-allowed"
            : "bg-gradient-to-r from-[#F26423] to-[#FEE403] hover:bg-orange-400"
        }`}
      >
        <Image src={NextIcon} alt="Next Icon" width={8} height={14} />
      </button>
    </div>
  );
};

export default CreatorAssetCarousel;
