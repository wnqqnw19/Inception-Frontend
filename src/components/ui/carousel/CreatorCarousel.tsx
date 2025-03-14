"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import PinIcon from "@/assets/images/creator/pin.svg";
import VideoIcon from "@/assets/images/creator/video.svg";
import { AuctionNFT } from "@/types";
import { ethers } from "ethers";
import { getNFTsForCreator, updateEndAuctionStatus } from "@/api/asset";
import { EndAuctionModal } from "@/components/modal/EndAuctionModal";
import { useSocket } from "@/context/SocketContext";
import toast from "react-hot-toast";

interface CreatorAssetCarouselProps {
  setNftTokenId: (id: string) => void;
}
const CreatorAssetCarousel = ({ setNftTokenId }: CreatorAssetCarouselProps) => {
  const { socket, isSocketConnected } = useSocket();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [auctionNfts, setAuctionNfts] = useState<AuctionNFT[]>([]);
  const [isShowFinalizeMetadataModal, setShowFinalizeMetadataMoal] =
    useState(false);
  const [selectedAuctionId, setSelectedAuctionId] = useState<number | null>(
    null
  );
  const [auctionEnded, setAuctionEnded] = useState(false);
  const [nftTransferConfirm, setNftTransferConfirm] = useState(false);
  let auctionTimer = useRef<any>(null);

  useEffect(() => {
    const fetchNFTInfo = async () => {
      const fetchedNFTs = await getNFTsForCreator();
      if (fetchedNFTs != null) {
        console.log(fetchedNFTs);
        setAuctionNfts(fetchedNFTs);
      }
    };
    fetchNFTInfo();
  }, []);

  useEffect(() => {
    console.log(auctionNfts);
  }, [auctionNfts]);

  useEffect(() => {
    if (isSocketConnected && socket) {
      socket.emit("joinAuction", setNftTokenId);
      socket.on("blockchain:bidPlaced", (data) => {
        console.log("New bid placed:", data);
        console.log("Place BId Listen Data:", data);

        const fetchNFTInfo = async () => {
          const fetchedNFTs = await getNFTsForCreator();
          if (fetchedNFTs != null) {
            console.log(fetchedNFTs);
            setAuctionNfts(fetchedNFTs);
          }
        };
        fetchNFTInfo();

        toast.success(
          `New bid placed: ${data.highestBid} by ${data.highestBidder.slice(
            0,
            6
          )}...`
        );
      });
    } else {
      console.warn("Socket is not initialized");
    }

    return () => {
      if (socket) {
        socket.disconnect();
        console.log("Disconnected from WebSocket server in Bidder Page:");
      }
    };
  }, [isSocketConnected, socket]);

  useEffect(() => {
    const nft = auctionNfts.find((nft) => nft.tokenId);
    if (nft && nft.tokenId) {
      localStorage.setItem("tokenId", nft.tokenId);
    }
  }, [auctionNfts]);

  // Function to get auction status
  const getAuctionStatus = (auction: AuctionNFT) => {
    const now = new Date();
    const endTime = new Date(auction.endTime);
    return now >= endTime ? "ENDED" : "ACTIVE";
  };

  useEffect(() => {
    const checkEndAuction = () => {
      const endedAuction = auctionNfts.find(
        (nft) => new Date(nft.endTime) <= new Date()
      );

      if (endedAuction) {
        // const updateAuctionStatus = async () => {
        //   const res = await updateEndAuctionStatus(endedAuction.tokenId);
        //   console.log(res);
        // };

        // updateAuctionStatus();
        setSelectedAuctionId(Number(endedAuction.tokenId));
        setShowFinalizeMetadataMoal(true);
      }
    };

    if (!auctionEnded || !nftTransferConfirm) {
      setShowFinalizeMetadataMoal(false);
      const interval = setInterval(checkEndAuction, 1000);
      auctionTimer.current = interval;
      return () => clearInterval(interval);
    }
  }, [auctionNfts]);

  const handleCloseEndAuctionModal = () => {
    clearInterval(auctionTimer.current);
    setShowFinalizeMetadataMoal(false);
    setSelectedAuctionId(null);
  };

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      {isShowFinalizeMetadataModal && selectedAuctionId !== null && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <EndAuctionModal
              auction_id={selectedAuctionId}
              setAuctionEnded={setAuctionEnded}
              setNftTransferConfirm={setNftTransferConfirm}
              onClose={handleCloseEndAuctionModal}
            />
          </div>
        </div>
      )}

      <div className="flex transition-transform duration-500 ease-in-out gap-2">
        {auctionNfts.map((auction_nft, nftIndex) => (
          <div
            key={nftIndex}
            className="relative flex flex-col w-full sm:w-[434px] relative bg-white rounded-2xl px-4 py-5 gap-[18px] flex-shrink-0 border border-gray-300 z-20"
          >
            {/* Display Auction Status */}
            <div className="absolute top-1 left-2 ">
              <span
                className={`text-sm font-semibold ${
                  getAuctionStatus(auction_nft) === "ENDED"
                    ? "text-red-500"
                    : "text-green-500"
                }`}
              >
                {getAuctionStatus(auction_nft)}
              </span>
            </div>
            <div className="flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center z-30">
              <button title="Pin this item">
                <Image src={PinIcon} alt="Pin" width={16} height={16} />
              </button>
            </div>

            <div className="flex flex-row justify-between gap-[21px]">
              <div className="flex gap-3 items-center">
                <Image
                  src={VideoIcon}
                  alt="Video Image"
                  width={32}
                  height={32}
                />
                <div>
                  <p className="text-base font-medium leading-base text-black">
                    {auction_nft?.nft?.assets
                      ?.map((asset: any) => asset.title)
                      .join(" and ")}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p className="text-xl font-medium">
                  {auction_nft?.paymentToken === "ETH" && "ETH"}
                </p>
                <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                  {auction_nft?.paymentToken === "USDT"
                    ? Number(auction_nft?.minBid) / 1e6
                    : ethers.formatEther(auction_nft?.minBid || "0")}
                </p>
                <p className="text-xl font-medium">
                  {auction_nft?.paymentToken === "USDT" && "USDT"}
                </p>
              </div>
            </div>

            <div className="flex justify-between gap-2">
              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="flex items-center gap-1 text-[#51D623]">
                  {/* <p className="text-base sm:text-[22px] leading-[33px] font-semibold">
                    {ethers.formatEther(auction_nft?.highestBid || "0")}
                  </p> */}
                  <p className="text-base font-medium">
                    {auction_nft?.paymentToken === "ETH" && "ETH"}
                  </p>
                  <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                    {auction_nft?.paymentToken === "USDT"
                      ? Number(auction_nft?.highestBid) / 1e6
                      : ethers.formatEther(auction_nft?.highestBid || "0")}
                  </p>
                  <p className="text-base font-medium">
                    {auction_nft?.paymentToken === "USDT" && "USDT"}
                  </p>
                </span>
                <span className="text-xs font-semibold text-[#51D623]">
                  Highest Bid
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                  {auction_nft.totalBids}
                </span>
                <span className="text-xs font-semibold text-[#707070]">
                  No. of Biddings
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="text-base sm:text-[22px] leading-[33px] font-semibold text-[#707070]">
                  {100 - auction_nft.totalBids}
                </span>
                <span className="text-xs font-semibold text-[#707070]">
                  Available Bid
                </span>
              </div>

              <div className="flex flex-col justify-center items-start sm:items-center">
                <span className="flex items-center gap-1 text-[#F70000]">
                  <p className="text-base font-medium">
                    {auction_nft?.paymentToken === "ETH" && "ETH"}
                  </p>
                  <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                    {auction_nft?.paymentToken === "USDT"
                      ? Number(auction_nft?.minBid) / 1e6
                      : ethers.formatEther(auction_nft?.minBid || "0")}
                  </p>
                  <p className="text-base font-medium">
                    {auction_nft?.paymentToken === "USDT" && "USDT"}
                  </p>
                </span>
                <span className="text-xs font-semibold text-[#F70000]">
                  Lowest Bid
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => setCurrentIndex((prev) => Math.max(prev - 1, 0))}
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
        onClick={() =>
          setCurrentIndex((prev) => Math.min(prev + 1, auctionNfts.length - 1))
        }
        className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === auctionNfts.length - 1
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
