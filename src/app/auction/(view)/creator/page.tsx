"use client";

import Image from "next/image";
import { useState } from "react";
import Chat from "@/components/Chat";
import VideoPalyer from "@/components/VideoPlayer";
import Bidder from "@/app/assets/images/bidder/bidder.png";
import MdiEye from "@/app/assets/images/bidder/mdi_eye.png";
import Creator from "@/app/assets/images/bidder/creator.png";
import AuctionStatusView from "@/components/AuctionStatusView";

export default function BidderViewpage() {
  const [isChatVisible, setIsChatVisible] = useState(true);

  const toggleChatVisibility = () => {
    setIsChatVisible((prev) => !prev);
  };

  return (
    <div className="flex flex-col h-auto mt-[70px] sm:mt-[100px]">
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

          <div className="flex flex-col lg:flex-row justify-between mt-4">
            <div className="flex flex-col">
              <div className="flex flex-col sm:flex-row gap-6 relative">
                <VideoPalyer
                  src="#"
                  toggleChat={toggleChatVisibility}
                  isChatVisible={isChatVisible}
                ></VideoPalyer>
                <div className="flex sm:hidden justify-between items-center">
                  <p className="text-black text-xl font-medium leading-[26px] max-w-[194px]">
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

                <div className="flex flex-row sm:flex-col gap-4">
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
                <AuctionStatusView />
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
              {isChatVisible && <Chat toggleChat={toggleChatVisibility} />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
