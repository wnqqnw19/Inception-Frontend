"use client";

import Image from "next/image";
import { Suspense, useState } from "react";
import Chat from "@/components/chat/Chat";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import Creator from "@/assets/images/bidder/creator.png";
import AuctionStatusView from "@/components/auctions/AuctionStatusView";
import { FadeLoader } from "react-spinners";
import { useRouter } from "next/navigation";
import { generateRoomId } from "@/utils/client";

export default function BidderViewpage() {
  const router = useRouter();
  const [isChatVisible, setIsChatVisible] = useState(true);

  const toggleChatVisibility = () => {
    setIsChatVisible((prev) => !prev);
  };

  const startToShow = () => {
    router.push(`/auction/rooms/${generateRoomId()}`);
  };

  return (
    <Suspense
      fallback={<FadeLoader height={10} width={3} radius={1} color="#36d7b7" />}
    >
      <div className="flex flex-col h-auto mt-[70px] sm:mt-[100px]">
        <div className="flex justify-center items-center max-w-[1280px] mx-auto">
          <main className="w-[375px] sm:w-full pt-1 sm:pt-8">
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
              <div className="flex flex-col h-[60vh] justify-between items-center">
                {/* <div className="flex sm:hidden justify-between items-start pb-3">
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
                  <CreatorVideoStream
                    toggleChat={toggleChatVisibility}
                    isChatVisible={isChatVisible}
                  />
                  <Image
                    src={Creator}
                    alt="Creator"
                    width={173}
                    height={97}
                    className="rounded-xl absolute w-[104px] sm:w-[173px] h-[59px] sm:h-[97px] bottom-2 sm:bottom-[22px] top-2 sm:top-auto left-2 sm:left-[22px] border-[2px] border-[#0CF681]"
                  />
                </div> */}

                <button
                  style={{ marginTop: "1rem" }}
                  className="w-[300px] h-[60px] font-normal text-lg border border-gray-400 rounded-lg"
                  onClick={startToShow}
                >
                  Start to Show
                </button>

                <div className="flex flex-col md:flex-row gap-4 mt-4">
                  <AuctionStatusView />
                </div>
              </div>

              {/* <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                {isChatVisible && <Chat toggleChat={toggleChatVisibility} />}
              </div> */}
            </div>
          </main>
        </div>
      </div>
    </Suspense>
  );
}
