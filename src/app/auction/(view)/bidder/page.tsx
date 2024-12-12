"use client";

import Image from "next/image";
import { Suspense, useState } from "react";
import Chat from "@/components/Chat";
import BidItem from "@/components/BidItem";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import Creator from "@/assets/images/bidder/creator.png";
import WalletIcon from "@/assets/images/bidder/wallet.svg";
import CustomBidModal from "@/components/modal/CustomBidModal";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import BidderVideoStream from "@/components/ui/BidderViewStream";
import { FadeLoader } from "react-spinners";

export default function BidderViewpage() {
  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);

  const handleBidClick = () => {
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

  return (
    <Suspense
      fallback={
        <FadeLoader
          height={10}
          width={3}
          radius={1}
          color="#36d7b7"
        />
      }
    >
      <div className="flex flex-col h-auto mt-[70px] sm:mt-[100px]">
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

        <div className="flex justify-center items-center max-w-[1280px] mx-auto">
          <main className="w-[343px] sm:w-full pt-1 sm:pt-8">
            <div className="hidden sm:flex justify-between items-center">
              <p className="text-black text-4xl font-medium leading-[47px]">
                Sailor Twift - New Pop Song
              </p>
              <div className="flex gap-[7px]">
                <div className="flex justify-between items-center pt-[2px] pr-1 pb-[2px] pl-1">
                  <Image src={MdiEye} alt="Eye" width={16} height={16} />
                  <p className="text-xs leading-4 font-semibold">3K+</p>
                </div>
                <div className="bg-[#F70000] border rounded-[100px] w-[70px] h-[30px] text-center">
                  <p className="text-white font-medium text-xl leading-[26px]">
                    Live
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col xl:flex-row justify-between mt-4">
              <div className="flex flex-col">
                <div className="flex sm:hidden justify-between items-start pb-3">
                  <p className="text-black text-xl font-medium leading-[26px] max-w-[194px]">
                    Sailor Twift <br /> New Pop Song
                  </p>
                  <div className="flex gap-[5px]">
                    <div className="flex justify-between items-center pt-[2px] pr-1 pb-[2px] pl-1">
                      <Image src={MdiEye} alt="Eye" width={16} height={16} />
                      <p className="text-xs leading-4 font-semibold">3K+</p>
                    </div>
                    <div className="bg-[#F70000] border rounded-[100px] w-[60px] h-5 text-center">
                      <p className="text-white font-medium text-[14px] leading-[18px]">
                        Live
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-6 relative">
                  <BidderVideoStream />
                  <Image
                    src={Creator}
                    alt="Creator"
                    width={173}
                    height={97}
                    className="rounded-xl absolute w-[104px] sm:w-[173px] h-[59px] sm:h-[97px] top-2 sm:top-[22px] left-2 sm:left-[22px] border-[2px] border-[#0CF681]"
                  />
                </div>

                <div className="flex flex-col md:flex-row gap-4 mt-4">
                  <BidItem onBidClick={handleBidClick} />
                  <BidItem onBidClick={handleBidClick} />
                  <BidItem onBidClick={handleBidClick} />
                </div>
              </div>

              <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                <Chat
                  toggleChat={function (): void {
                    throw new Error("Function not implemented.");
                  }}
                />
                <button className="flex justify-center items-center w-full sm:w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]">
                  {" "}
                  <Image
                    src={WalletIcon}
                    alt="Wallet"
                    className="w-[21px] h-[18px] mr-2"
                  />
                  Connect wallet
                </button>
              </div>
            </div>
          </main>
        </div>
      </div>
    </Suspense>
  );
}
