"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import VideoIcon from "@/assets/images/bidder/video.svg";
import PinIcon from "@/assets/images/bidder/pin.svg";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import CustomBidModal from "@/components/modal/CustomBidModal";
import { getAssetForAuction } from "@/api/asset";
import { BeatLoader } from "react-spinners";

type newGroup = {
  groupId: number;
  price: string;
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

interface BidderCarouselProps {
  getVideoType: (videoType: number) => void;
}

const BidderCarousel = ({ getVideoType }: BidderCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);

  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState<string | null>(null);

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

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("Token not found");
          return;
        }

        const assets = await getAssetForAuction();
        const videoType = assets[0]?.video_type;

        if (videoType !== undefined) {
          getVideoType(videoType);
        }

        setAuctionAssets(assets);
        setLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const handleClickBidNow = () => {
    setIsAuctionModalOpen(true);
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

  if (loading)
    return (
      <div className="relative w-full max-w-[959px] mx-auto overflow-hidden flex justify-center items-center mt-14">
        <BeatLoader color="#36d7b7" loading={true} />
      </div>
    );
  if (errors) return <div>Error: {errors}</div>;

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      {isAuctionModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <AuctionItemDetailCard
              onClose={handleCloseAuctionModal}
              onBidNow={handleOpenCustomBidModal}
            />
          </div>
        </div>
      )}

      {isCustomBidModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <CustomBidModal onClose={handleCloseCustomBidModal} />
          </div>
        </div>
      )}

      <div
        className="flex transition-transform duration-500 ease-in-out gap-2"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {auctionAssets.map((auction) =>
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
                  <div className="flex items-center gap-[18px]">
                    <p className="font-semibold text-[32px] leading-[42px]">
                      ${group.price}
                    </p>
                    <button
                      onClick={handleClickBidNow}
                      className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-8 py-[10px] rounded-[100px]"
                    >
                      Bid Now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {/* {items.map((item) => (
        
        ))} */}
      </div>

      {/* Navigation Buttons */}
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
