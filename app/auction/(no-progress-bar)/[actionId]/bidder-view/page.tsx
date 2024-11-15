"use client";

import ViewFooter from "@/components/footer/ViewFooter";
import Image from "next/image";
import MdiEye from "@/app/assets/auction/mdi_eye.png";
import BidItem from "@/components/BidItem";
import VideoPalyer from "@/components/VideoPlayer";
import WalletIcon from "@/app/assets/auction/wallet.svg";
import Creator from "@/app/assets/auction/creator.png";
import Bidder from "@/app/assets/auction/bidder.png";

import Chat from "@/components/Chat";
import { useState } from "react";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import CustomBid from "@/components/modal/CustomBid";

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
    <div className="flex flex-col min-h-screen mt-[70px] sm:mt-[100px]">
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
            <CustomBid onClose={handleCloseCustomBidModal} />
          </div>
        </div>
      )}
      <div className="container mx-auto">
        <main className="w-full pl-20 pr-8 pt-8">
          <div className="flex justify-between items-center">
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
              <div className="flex gap-6">
                <VideoPalyer src="#"></VideoPalyer>
                <div className="flex flex-col gap-4">
                  <Image
                    src={Creator}
                    alt="Creator"
                    width={170}
                    height={142}
                    className="rounded-4"
                  />
                  <Image
                    src={Bidder}
                    alt="Creator"
                    width={170}
                    height={142}
                    className="rounded-4"
                  />
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-4 mt-4">
                <BidItem onBidClick={handleBidClick} />
                <BidItem onBidClick={handleBidClick} />
                <BidItem onBidClick={handleBidClick} />
              </div>
            </div>

            <div>
              <Chat />
              <button className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]">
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
      <ViewFooter />
    </div>
  );
}
