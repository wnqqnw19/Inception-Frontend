"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import PinIcon from "@/assets/images/creator/pin.svg";
import VideoIcon from "@/assets/images/creator/video.svg";
import { AuctionNFT } from "@/types";
import { ethers } from "ethers";
import { getNFTsForCreator } from "@/api/asset";

const CreatorAssetCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [auctionNftState, setAuctionNftState] = useState<AuctionNFT[]>([]);
  // const totalItems = auctionNft.reduce(
  //   (acc, auction) => acc + auction.groups.length,
  //   0
  // );

  useEffect(() => {
    const fetchNFTInfo = async () => {
      const fetchedNFTs = await getNFTsForCreator();

      console.log(fetchedNFTs);
      if (fetchedNFTs != null) {
        setAuctionNftState(fetchedNFTs);
      }
    };
    fetchNFTInfo();
  }, []);

  // useEffect(() => {
  //   setAuctionNftState(auctionNft);
  // }, [auctionNft]);

  const prevSlide = () => {
    // setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  const nextSlide = () => {
    // setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  const togglePin = (auctionId: number, groupId: number) => {
    // setAuctionNft((prevAssets) =>
    //   prevAssets.map((auction) =>
    //     auction.auctionId === auctionId
    //       ? {
    //           ...auction,
    //           groups: auction.groups.map((group) =>
    //             group.groupId === groupId
    //               ? { ...group, pinned: !group.pinned }
    //               : group
    //           ),
    //         }
    //       : auction
    //   )
    // );
  };

  useEffect(() => {
    console.log(auctionNftState);
  }, [auctionNftState]);

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out gap-2"
        // style={{
        //   transform: `translateX(-${
        //     (currentIndex / auctionNftState.length) * 100
        //   }%)`,
        // }}
      >
        {auctionNftState.map((auction_nft, nftIndex) => (
          <div
            key={nftIndex}
            className="flex flex-col w-full sm:w-[434px] relative bg-white rounded-2xl px-4 py-5 gap-[18px] flex-shrink-0 border border-gray-300 z-20"
          >
            <div className="flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center z-30">
              <button
                // onClick={() => togglePin(auction_nft.tokenId, nft.tokenId)}
                title="Pin this item"
              >
                <Image
                  src={PinIcon}
                  alt="Pin"
                  width={16}
                  height={16}
                  // className={`${nftIndex.pinned ? "opacity-100" : "opacity-50"}`}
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
                  {/* <p className="text-base font-semibold leading-[21px]">
                    Inception Video
                  </p>
                  <a
                    href="#"
                    className="text-xs font-normal leading-[18px] text-[#2700C1] underline decoration-2"
                  >
                    Standard Personal Right
                  </a> */}
                  <p className="text-base font-medium leading-base text-black">
                    {auction_nft?.nft?.assets
                      ?.map((asset) => asset.title)
                      .join(" and ")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                  {ethers.formatEther(auction_nft?.minBid || "0")}
                </p>
                {/* <p className="text-2xl font-medium">
                    {auction_nft.minBidUnit?.toLowerCase()}
                  </p> */}
              </div>
            </div>

            <div className="flex justify-between gap-2">
              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="flex items-center gap-1 text-[#51D623]">
                  <p className="text-base sm:text-[22px] leading-[33px] font-semibold ">
                    {" "}
                    {ethers.formatEther(auction_nft?.highestBid || "0")}
                  </p>
                  {/* <p className="text-xl font-medium">
                      {group.priceUnit?.toLowerCase()}
                    </p> */}
                </span>
                <span className="text-xs leading-[13px] font-semibold text-[#51D623]">
                  Highest Bid
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                  {auction_nft.totalBids}
                </span>
                <span className="text-xs leading-[13px] font-semibold text-[#707070]">
                  No. of Biddings
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                  {100 - auction_nft.totalBids}
                </span>
                <span className="text-xs leading-[13px] font-semibold text-[#707070]">
                  Available Bid
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="flex items-center gap-1 text-[#F70000]">
                  <p className="text-base sm:text-[22px] leading-[33px] font-semibold ">
                    {" "}
                    {ethers.formatEther(auction_nft?.minBid || "0")}
                  </p>
                  {/* <p className="text-xl font-medium">
                      {group.priceUnit?.toLowerCase()}
                    </p> */}
                </span>
                <span className="text-xs leading-[13px] font-semibold text-[#F70000]">
                  Lowest Bid
                </span>
              </div>
            </div>
          </div>
        ))}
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
        // disabled={currentIndex === totalItems - 1}
        className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === 5 - 1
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
