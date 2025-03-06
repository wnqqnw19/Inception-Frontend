"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import VideoIcon from "@/assets/images/bidder/video.svg";
import PinIcon from "@/assets/images/bidder/pin.svg";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import CustomBidModal from "@/components/modal/CustomBidModal";
import { buyNFT, endNFTAuction } from "@/services/auctionService";
import { toast } from "react-toastify";
import { AuctionNFT, NFTAsset } from "@/types";
import { ethers } from "ethers";
import { useSocket } from "@/context/SocketContext";
import {
  getAuctionResults,
  getNFTsForBidder,
  getAuctionWinner,
} from "@/api/asset";
import { WinnerNotifyModal } from "@/components/modal/WinnerNotifyModal";

interface BidderCarouselProps {
  setAuctionEnd: (auctionEnd: boolean) => void;
  setLoading?: (loading: boolean) => void;
}

const BidderCarousel = ({ setAuctionEnd }: BidderCarouselProps) => {
  const { socket, isSocketConnected } = useSocket();

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);
  const [isWinnerNotifyModalOpen, setIsWinnerNotifyModalOpen] = useState(false);

  const [nftAssets, setNftAssets] = useState<NFTAsset[]>([]);

  const [priceUnit, setPriceUnit] = useState("");
  const [currentBidPrice, setCurrentBidPrice] = useState(0);
  const [bidPaymentToken, setBidPaymentToken] = useState("");
  const [selectedAuctionId, setSelectedAuctionId] = useState(0);
  const [endTime, setEndTime] = useState("");
  const [totalBids, setTotalBids] = useState(0);

  const [auctionId, setAuctionId] = useState("1");
  const [isNotAllowChat, setNotAllowChat] = useState(true);
  const [isAuctionEnded, setIsAuctionEnded] = useState(false);

  const [loading, setLoading] = useState(false);
  const [nfts, setNfts] = useState<AuctionNFT[]>([]);
  const [endedNftTokenId, SetEndedNftTokenId] = useState("");

  const onwerWalletAddress = localStorage.getItem("walletAddress") as string;
  const [isWinner, setIsWinner] = useState(false);
  const [receivedMetadataURI, setReceivedMetadataURI] = useState("");
  const [stopFetchInfo, setStopFetchInfo] = useState(false);

  let auctionTimer = useRef<any>(null);

  useEffect(() => {
    const fetchNFTInfo = async () => {
      const fetchedNFTs = await getNFTsForBidder();

      if (fetchedNFTs != null) {
        setNfts(fetchedNFTs);
      }
    };
    setLoading(false);
    fetchNFTInfo();
  }, []);

  useEffect(() => {
    if (!stopFetchInfo) {
      const checkEndAuction = () => {
        if (!nfts || nfts.length === 0 || !nfts[0].endTime) {
          return;
        }

        const endtime = new Date(nfts[0].endTime);
        const now = new Date();
        const remainingTime = endtime.getTime() - now.getTime();

        // Only fetch auction results if the auction hasn't ended yet
        if (remainingTime < 0 && !isAuctionEnded) {
          const fetchAuctionResults = async () => {
            const auctionResult = await getAuctionWinner(
              nfts[0].tokenId,
              onwerWalletAddress
            );

            console.log("Auction Results:", auctionResult);
            console.log("My Wallet Address:", onwerWalletAddress);
            console.log("MetadataURI:", auctionResult.metadataURI);
            setIsWinnerNotifyModalOpen(true);

            if (auctionResult.success) {
              setIsWinner(true);
              setReceivedMetadataURI(auctionResult.metadataURI);
            } else {
              setIsWinner(false);
            }

            // Set auction as ended after fetching results
            setIsAuctionEnded(true);
            setAuctionEnd(true);
          };

          fetchAuctionResults();
        }
      };

      const interval = setInterval(checkEndAuction, 1000);
      auctionTimer.current = interval;
      return () => clearInterval(interval);
    }
  }, [nfts, stopFetchInfo]);

  useEffect(() => {
    if (isSocketConnected && socket) {
      socket.emit("joinAuction", auctionId);
      socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
        setNotAllowChat(isNotAllowChat);
      });

      socket.on("blockchain:auctionCreated", (data) => {
        console.log("New auction created:", data);
        toast.success(`New auction created with ID: ${data.auctionId}`);
      });

      socket.on("blockchain:bidPlaced", (data) => {
        console.log("New bid placed:", data);
        console.log("Place BId Listen Data:", data);

        const fetchNFTInfo = async () => {
          const fetchedNFTs = await getNFTsForBidder();

          if (fetchedNFTs != null) {
            setNfts(fetchedNFTs);
          }
        };
        fetchNFTInfo();

        toast.success(
          `New bid placed: ${data.highestBid} by ${data.highestBidder.slice(
            0,
            6
          )}...`
        );
        setLoading(false);
        setIsCustomBidModalOpen(false);
      });

      socket.on("blockchain:auctionEnded", (data) => {
        console.log("Auction ended:", data);
        SetEndedNftTokenId(data.tokenId);

        toast.success(`Auction ended! Winner: ${data.winner.slice(0, 6)}...`);
        console.log("MetadataURL:", data.finalMetadataURI);
        console.log("Winner:", data.highestBidder);
        console.log("Owner Address:", onwerWalletAddress);
        if (data.highestBidder === onwerWalletAddress) {
          setReceivedMetadataURI(data.finalMetadataURI);
          setIsWinner(true);
        }
        setIsAuctionEnded(true);

        // Refresh auction data
        // fetchAuctionData(data.auctionId);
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
    console.log("Received Metadata URL:", receivedMetadataURI);
  }, [receivedMetadataURI]);

  const totalItems = 1;

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  };
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalItems);
  };
  const togglePin = (nftId: string, groupId: number) => {};

  const handleClickBidNow = (
    currentBid: number,
    auctionId: number,
    endTime: string,
    totalBids: number,
    payment_token: string,
    assets: NFTAsset[]
  ) => {
    setCurrentBidPrice(currentBid);
    setSelectedAuctionId(auctionId);
    setIsAuctionModalOpen(true);
    setEndTime(endTime);
    setTotalBids(totalBids);
    setNftAssets(assets);
    setBidPaymentToken(payment_token);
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

  useEffect(() => {
    console.log(nfts);
  }, [nfts]);

  const handleCloseAuctionModal = () => {
    setIsAuctionModalOpen(false);
  };

  const handleOpenCustomBidModal = () => {
    setIsAuctionModalOpen(false);
    setIsCustomBidModalOpen(true);
  };

  const handleCloseCustomBidModal = () => {
    clearInterval(auctionTimer.current);
    setIsCustomBidModalOpen(false);
  };

  const handleCloseWinnerNotifyModal = () => {
    clearInterval(auctionTimer.current);
    setIsWinnerNotifyModalOpen(false);
    setStopFetchInfo(true);
  };

  return (
    <>
      {isWinnerNotifyModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <WinnerNotifyModal
              onClose={handleCloseWinnerNotifyModal}
              nftAssets={nfts}
              receivedMetadataURL={receivedMetadataURI}
              isWinner={isWinner}
            />
          </div>
        </div>
      )}
      {isAuctionEnded ? (
        <>
          <div className="flex justify-center items-center mt-10">
            <p className="text-xl font-bold">
              Auction ended! No NFT For Auction
            </p>
          </div>
        </>
      ) : (
        <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
          {isAuctionModalOpen && (
            <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
              <div className="bg-white max-md mx-auto rounded-lg relative">
                <AuctionItemDetailCard
                  currentBidPrice={currentBidPrice}
                  paymentToken={bidPaymentToken}
                  nftAssets={nftAssets}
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
                  currentBidPrice={currentBidPrice}
                  endtime={endTime}
                  totalBids={totalBids}
                  priceUnit={bidPaymentToken}
                  setEndAuction={setIsAuctionEnded}
                  setIsCustomBidModalOpen={setIsCustomBidModalOpen}
                  onClose={handleCloseCustomBidModal}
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
            {nfts.map((auction_nft, index) => (
              <div key={index} className="flex flex-col md:flex-row gap-4 mt-4">
                <div className="w-[281px] h-[141px] relative bg-white rounded-2xl">
                  {/* <button
                    onClick={() => togglePin(auction_nft.nft[0].id, index)}
                    title="Pin this item"
                    className={`flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center ${
                      group.pinned ? "opacity-100" : "opacity-50"
                    }`}
                  >
                    <Image src={PinIcon} alt="Pin" width={16} height={16} />
                  </button> */}
                  <div className="flex flex-col gap-[21px] py-[19px] px-4">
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
                    <div className="flex items-center justify-center gap-[18px]">
                      <div className="flex items-center gap-2">
                        <p className="text-xl font-medium">
                          {auction_nft?.paymentToken === "ETH" && "ETH"}
                        </p>
                        <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                          {auction_nft?.paymentToken === "USDT"
                            ? Number(auction_nft?.minBid) / 1e6
                            : ethers.formatEther(
                                auction_nft?.currentBid || "0"
                              )}
                        </p>
                        <p className="text-xl font-medium">
                          {auction_nft?.paymentToken === "USDT" && "USDT"}
                        </p>
                      </div>
                      <button
                        onClick={() =>
                          handleClickBidNow(
                            auction_nft?.paymentToken === "USDT"
                              ? Number(auction_nft?.currentBid) || 0
                              : parseFloat(
                                  ethers.formatEther(
                                    auction_nft?.currentBid ?? BigInt(0)
                                  )
                                ),
                            Number(auction_nft?.tokenId),
                            auction_nft?.endTime,
                            auction_nft?.totalBids,
                            auction_nft?.paymentToken as string,
                            auction_nft?.nft?.assets
                          )
                        }
                        className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-[14px] py-[9px] rounded-[100px]"
                      >
                        Bid Now
                      </button>
                      {/* {group?.priceType === "Sale" ? (
                        <button
                          onClick={() =>
                            handleClickBuyNow(group.groupId, "ipfs://", group.price)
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
                      )} */}
                    </div>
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
            <Image
              src={PreviousIcon}
              alt="Previous Icon"
              width={8}
              height={14}
            />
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
      )}
    </>
  );
};

export default BidderCarousel;
