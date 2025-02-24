"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PreviousIcon from "@/assets/images/creator/carousel-previous.svg";
import NextIcon from "@/assets/images/creator/carousel-next.svg";
import VideoIcon from "@/assets/images/bidder/video.svg";
import PinIcon from "@/assets/images/bidder/pin.svg";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import CustomBidModal from "@/components/modal/CustomBidModal";
import { buyNFT, endAuction } from "@/services/auctionService";
import { toast } from "react-toastify";
import { AuctionNfts, NFTAuction } from "@/types";
import { ethers } from "ethers";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { useSocket } from "@/context/SocketContext";
import {
  getAllAuctionNFTs,
  getAuctionById,
  getNFTsForBidder,
} from "@/api/asset";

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
  auctionNftData: AuctionNfts[];
}

const BidderCarousel = () => {
  const { socket, isSocketConnected } = useSocket();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);
  const [auctionAssets, setAuctionAssets] = useState<AuctionNfts[]>([]);
  const [auctionNftData, setAuctionNftData] = useState<AuctionNfts[]>([]);

  const [minBid, setMinBid] = useState(0);
  const [priceUnit, setPriceUnit] = useState("");
  const [currentBidPrice, setCurrentBidPrice] = useState(0);
  const [selectedAuctionId, setSelectedAuctionId] = useState(0);
  const [endtime, setEndTime] = useState("");
  const [totalBids, setTotalBids] = useState(0);
  const [auctionId, setAuctionId] = useState("1");
  const [isNotAllowChat, setNotAllowChat] = useState(true);
  const [currentBid, setCurrentBid] = useState(0);
  const [highestBidder, setHighestBidder] = useState("");

  const [endAuction, setEndAuction] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<string | null>(null);

  const [nfts, setNfts] = useState<NFTAuction[]>([]);

  useEffect(() => {
    setAuctionAssets(auctionNftData);
  }, [auctionNftData]);

  useEffect(() => {
    const fetchNFTInfo = async () => {
      const nftData = await getNFTsForBidder();

      if (nftData != null) {
        setNfts(nftData);
      }
    };

    fetchNFTInfo();
  }, []);

  // useEffect(() => {
  //   const fetchAuction = async () => {
  //     try {
  //       const auctionNftsData = await getAllAuctionNFTs();

  //       if (auctionNftData != null) {
  //         setAuctionNftData(auctionNftsData);
  //       }
  //     } catch (error: any) {
  //       setErrors(error.message);
  //       setLoading(false);
  //     }
  //   };

  //   fetchAuction();
  //   setLoading(false);
  // }, []);

  const fetchAuctionData = async (auctionId: number) => {
    try {
      const auctionData = await getAuctionById(auctionId);
      if (auctionData != null) {
        // setAuctionAssets(auctionData);
        console.log("auctionData", auctionData);
      }
    } catch (error: any) {
      setErrors(error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Nft:", nfts);
  }, [nfts]);

  useEffect(() => {
    console.log("End Auction from CustomBidModal", endAuction);
  }, [endAuction]);

  useEffect(() => {
    if (isSocketConnected && socket) {
      socket.emit("joinAuction", auctionId);
      socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
        setNotAllowChat(isNotAllowChat);
      });

      socket.on("blockchain:auctionCreated", (data) => {
        console.log("New auction created:", data);
        // Update auction data in your state
        toast.success(`New auction created with ID: ${data.auctionId}`);
        // Refresh auction data
        // fetchAuctionData(data.auctionId);
      });

      socket.on("blockchain:bidPlaced", (data) => {
        console.log("New bid placed:", data);
        setCurrentBid(data.highestBid);
        setHighestBidder(data.highestBidder);

        toast.success(
          `New bid placed: ${data.highestBid} by ${data.highestBidder.slice(
            0,
            6
          )}...`
        );
        fetchAuctionData(data.auctionId);
        setLoading(false);
        setIsCustomBidModalOpen(false);
      });

      socket.on("blockchain:auctionEnded", (data) => {
        console.log("Auction ended:", data);
        toast.success(`Auction ended! Winner: ${data.winner.slice(0, 6)}...`);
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

  // useEffect(() => {
  //   if (currentBid && currentBid !== '0') {
  //     try {
  //       const formattedBid = ethers.formatEther(currentBid);
  //       setCurrentBidPrice(parseFloat(formattedBid));
  //     } catch (error) {
  //       console.warn('Error formatting bid:', error);
  //       setCurrentBidPrice(0);
  //     }
  //   } else {
  //     setCurrentBidPrice(0);
  //   }
  //   setTotalBidNumber(totalBids);
  // }, [currentBid]);

  // const totalItems = Math.round(
  //   auctionAssets.reduce((acc, auction) => acc + auction.groups.length, 0) / 3
  // );

  // Move to Previous Slide
  // const prevSlide = () => {
  //   setCurrentIndex((prev) => (prev - 1 + totalItems) % totalItems);
  // };

  // // Move to Next Slide
  // const nextSlide = () => {
  //   setCurrentIndex((prev) => (prev + 1) % totalItems);
  // };

  // // Pin Item
  // const togglePin = (auctionId: number, groupId: number) => {
  //   setAuctionAssets((prevAssets) =>
  //     prevAssets.map((auction) =>
  //       auction.auctionId === auctionId
  //         ? {
  //             ...auction,
  //             groups: auction.groups.map((group) =>
  //               group.groupId === groupId
  //                 ? { ...group, pinned: !group.pinned }
  //                 : group
  //             ),
  //           }
  //         : auction
  //     )
  //   );
  // };

  const handleClickBidNow = (
    currentBid: number,
    auctionId: number,
    endTime: string,
    totalBids: number
  ) => {
    setCurrentBidPrice(currentBid);
    setSelectedAuctionId(auctionId);
    setIsAuctionModalOpen(true);
    setEndTime(endTime);
    setTotalBids(totalBids);
  };

  useEffect(() => {
    console.log("endtime", endtime);
  }, [endtime]);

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

  const handleEndAuction = async (
    auctionId: number,
    finalMetadataURI: string
  ) => {
    // try {
    //   const result = await endAuction(auctionId, finalMetadataURI);
    //   if (result.success) {
    //     toast.success("Auction ended successfully!");
    //   } else {
    //     toast.error(result.message);
    //   }
    // } catch (error: any) {
    //   console.error("Error in handleEndAuction", error);
    //   toast.error("Failed to end the auction");
    // }
  };

  const checkAuctionEnd = (
    endtime: number,
    auctionId: number,
    finalMetadataURI: string
  ) => {
    const currentTime = new Date();
    const endTime = new Date(endtime);

    if (currentTime >= endTime) {
      handleEndAuction(auctionId, finalMetadataURI);
    }
  };

  useEffect(() => {
    if (endtime) {
      const timer = setInterval(checkAuctionEnd, 1000, endtime);
      return () => clearInterval(timer);
    }
  }, [endtime, selectedAuctionId]);

  return (
    <div className="relative w-full max-w-[959px] mx-auto overflow-hidden">
      {isAuctionModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative">
            <AuctionItemDetailCard
              // selectedAuctionId={selectedAuctionId}
              currentBidPrice={currentBidPrice}
              // endtime={endtime}
              // totalBids={totalBids}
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
              endtime={endtime}
              totalBids={totalBids}
              priceUnit={priceUnit}
              // setLoading={setLoading}
              setEndAuction={setEndAuction}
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
          <div
            key={auction_nft.nft[0].id || index}
            className="flex flex-col md:flex-row gap-4 mt-4"
          >
            <div className="w-[281px] h-[141px] relative bg-white rounded-2xl">
              {/* <button
                  onClick={() => togglePin(auction.auctionId, group.groupId)}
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
                      {auction_nft?.nft?.[0]?.assets
                        ?.map((asset) => asset.title)
                        .join(" and ")}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-[18px]">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-2xl leading-10 sm:leading-[42px]">
                      {auction_nft?.currentBid
                        ? ethers.formatEther(auction_nft?.currentBid)
                        : ethers.formatEther(auction_nft?.minBid)}
                    </p>
                    {/* <p className="text-2xl font-medium">
                      {group.priceUnit?.toLowerCase()}
                    </p> */}
                  </div>
                  <button
                    onClick={() =>
                      handleClickBidNow(
                        parseFloat(
                          ethers.formatEther(
                            auction_nft?.currentBid ?? BigInt(0)
                          )
                        ),
                        Number(auction_nft?.nft[0].tokenId),
                        auction_nft?.endTime,
                        auction_nft?.totalBids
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
        // onClick={prevSlide}
        disabled={currentIndex === 0}
        className={`absolute left-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === 0
            ? "bg-gray-200 cursor-not-allowed"
            : "bg-[#0000000A] hover:bg-gray-300"
        }`}
      >
        <Image src={PreviousIcon} alt="Previous Icon" width={8} height={14} />
      </button>

      {/* <button
        onClick={nextSlide}
        disabled={currentIndex === totalItems - 1}
        className={`absolute right-4 top-1/2 transform -translate-y-1/2 w-[40px] h-[40px] rounded-full flex justify-center items-center ${
          currentIndex === totalItems - 1
            ? "bg-gray-200 cursor-not-allowed"
            : "bg-gradient-to-r from-[#F26423] to-[#FEE403] hover:bg-orange-400"
        }`}
      >
        <Image src={NextIcon} alt="Next Icon" width={8} height={14} />
      </button> */}
    </div>
  );
};

export default BidderCarousel;
