"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import VideoIcon from "@/assets/images/bidder/video.svg";
import PinIcon from "@/assets/images/bidder/pin.svg";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import CustomBidModal from "@/components/modal/CustomBidModal";
import { buyNFT } from "@/services/auctionService";
import { toast } from "react-toastify";

type newGroup = {
  groupId: number;
  price: string;
  priceType: string;
  priceUnit: string;
  asset: { id: number }[];
  pinned?: boolean;
};
type Assets = {
  auctionId: number;
  start_date: string;
  start_time: string;
  timezone: string;
  biddingValue: number;
  biddingUnit: string;
  live_duration: number;
  bidding_duration: {
    value: number;
    unit: string;
  };
  groups: newGroup[];
};

interface BidderCarouselProps {
  auctionAssets: Assets[];
  bidderNum: number;
}

const BidderCarousel = ({ auctionAssets, bidderNum }: BidderCarouselProps) => {
  
  useEffect(() => {
    console.log({auctionAssets})
  }, [auctionAssets]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);
  const [auctionAssetsState, setAuctionAssets] = useState(auctionAssets);
  const [minBid, setMinBid] = useState(0);
  const [priceUnit, setPriceUnit] = useState("");
  const [currentBidPrice, setCurrentBidPrice] = useState("");

  const [selectedAuctionId, setSelectedAuctionId] = useState(0);

  const [startDate, setStartDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [timezone, setTimezone] = useState("");
  const [biddingValue, setBiddingValue] = useState(0);
  const [biddingUnit, setBiddingUnit] = useState("");

  const totalItems = Math.round(
    auctionAssets.reduce((acc, auction) => acc + auction.groups.length, 0) / 3
  );

  // Move to Previous Slide
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };

  // Move to Next Slide
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };

  // Pin Item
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

  const handleClickBidNow = (
    price: number,
    auctionId: number,
    start_date: string,
    start_time: string,
    timezone: string,
    biddingValue: number,
    biddingUnit: string,
    priceUnit: string
  ) => {
    setMinBid(price);
    setSelectedAuctionId(auctionId);
    setCurrentBidPrice(price.toString());
    setStartDate(start_date);
    setStartTime(start_time);
    setTimezone(timezone);
    setBiddingValue(biddingValue);
    setBiddingUnit(biddingUnit);
    setIsAuctionModalOpen(true);
    setPriceUnit(priceUnit);
  };

  const handleClickBuyNow = async (
    saleId: number,
    metadataURI: string,
    price: string
  ) => {
    try {
      const response = await buyNFT(saleId, metadataURI, price);
      if (response.success) {
        console.log("Transaction hash:", response.txHash);
        toast.success("NFT purchased successfully!");
      } else {
        console.error(response.message);
      }
    } catch (error: any) {
      console.log("Failed to buy NFT...");
    }
  };

  const handleCloseAuctionModal = () => {
    setIsAuctionModalOpen(false);
  };

  const handleOpenCustomBidModal = () => {
    setIsAuctionModalOpen(false);
    setIsCustomBidModalOpen(true);
  };

  const handleCloseCustomBidModal = () => {
    setIsCustomBidModalOpen(false);
  };

  useEffect(() => {
    console.log(auctionAssets);
  }, [auctionAssets]);

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      {isAuctionModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <AuctionItemDetailCard
              minBid={minBid}
              priceUnit={priceUnit}
              onClose={handleCloseAuctionModal}
              onBidNow={handleOpenCustomBidModal}
            />
          </div>
        </div>
      )}

      {isCustomBidModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <CustomBidModal
              selectedAuctionId={selectedAuctionId}
              onClose={handleCloseCustomBidModal}
              currentBidPrice={currentBidPrice}
              startDate={startDate}
              startTime={startTime}
              timezone={timezone}
              biddingValue={biddingValue}
              biddingUnit={biddingUnit}
              bidderNum={bidderNum}
              priceUnit={priceUnit}
            />
          </div>
        </div>
      )}

      <div
        className="flex transition-transform duration-500 ease-in-out gap-2"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {auctionAssetsState.map((auction) =>
          auction.groups.map((group) => (
            <div
              key={group.groupId}
              className="flex flex-col md:flex-row gap-4 mt-4"
            >
              <div className="w-[281px] h-[141px] relative bg-white rounded-2xl">
                <button
                  onClick={() => togglePin(auction.auctionId, group.groupId)}
                  title="Pin this item"
                  className={`flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center ${
                    group.pinned ? "opacity-100" : "opacity-50"
                  }`}
                >
                  <Image src={PinIcon} alt="Pin" width={16} height={16} />
                </button>
                <div className="flex flex-col gap-[21px] py-[19px] px-4">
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
                  <div className="flex items-center justify-center gap-[18px]">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-2xl leading-10 sm:leading-[42px]">
                        {group.price}{" "}
                      </p>
                      <p className="text-2xl font-medium">
                        {group.priceUnit?.toLowerCase()}
                      </p>
                    </div>
                    {group?.priceType === "Sale" ? (
                      <button
                        onClick={() =>
                          handleClickBuyNow(
                            group.groupId,
                            "ipfs://",
                            group.price
                          )
                        }
                        className="bg-green-500 text-[#FAFAFA] px-[14px] py-[9px] rounded-[100px]"
                      >
                        Buy Now
                      </button>
                    ) : (
                      <button
                        onClick={() =>
                          handleClickBidNow(
                            parseFloat(group?.price),
                            auction.auctionId,
                            auction.start_date,
                            auction.start_time,
                            auction.timezone,
                            auction.bidding_duration.value,
                            auction.bidding_duration.unit,
                            group.priceUnit
                          )
                        }
                        className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-[14px] py-[9px] rounded-[100px]"
                      >
                        Bid Now
                      </button>
                    )}
                  </div>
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

export default BidderCarousel;
