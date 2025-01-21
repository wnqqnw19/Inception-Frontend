"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
// import Chat from "@/components/chat/Chat";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import Creator from "@/assets/images/bidder/creator.png";
import { FadeLoader } from "react-spinners";
import { useRouter } from "next/navigation";
import { generateRoomId } from "@/utils/client";
import CreatorVideoStream from "@/components/ui/CreatorVideoStream";
import { setRoomName } from "@/redux/slices/streamSlice";
import { useDispatch } from "react-redux";
import { createStream, endStream } from "@/services/streamService";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { Chat } from "@/components/chat/Chat";
import CountdownToAuction from "@/components/auctions/Countdown";
import { getStartDateOfAuction } from "@/services/auctionService";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import { getAssetForAuction } from "@/api/asset";
import CustomToast from "@/components/ui/CustomToast";
import toast from "react-hot-toast";
import CreatorAssetCarousel from "@/components/ui/carousel/CreatorCarousel";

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

export default function BidderViewpage() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [isChatVisible, setIsChatVisible] = useState(true);
  const [roomName, setRoomName] = useState("");
  const [isHiddenStartBtn, setIsHiddenStartBtn] = useState(true);
  const [targetTime, setTargetTime] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);
  const [isAuctionExist, setIsAuctionExist] = useState(true);
  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);
  const [errors, setErrors] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token") as string;

    const fetchDate = async () => {
      try {
        const date = await getStartDateOfAuction(token);
        setTargetTime(date);
      } catch (error) {
        console.error("Error fetching date:", error);
      }
    };
  }, []);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const assets = await getAssetForAuction();
        if (assets != null) {
          setAuctionAssets(assets);
        } else {
          setIsAuctionExist(false);
          toast.custom((t) => (
            <CustomToast t={t} message="No Assets for Auction!" />
          ));
        }
        setLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const toggleChatVisibility = () => {
    setIsChatVisible((prev) => !prev);
  };

  const onLeaveEvent = () => {
    setRoomName("");
    endStream();
    setIsHiddenStartBtn(true);
  };

  const startToShow = async () => {
    const newRoomName = generateRoomId();
    setRoomName(newRoomName);
    setIsHiddenStartBtn(false);
  };

  return (
    <>
      {loading ? (
        <div className="w-screen h-screen bg-white flex items-center justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <>
          <Suspense
            fallback={
              <FadeLoader height={10} width={3} radius={1} color="#36d7b7" />
            }
          >
            <div className="flex flex-col h-auto mt-[70px] sm:mt-[100px] w-full flex-grow">
              <div className="flex justify-center items-center max-w-[1280px] mx-auto h-full">
                <main className="w-[375px] sm:w-full pt-1 sm:pt-2 h-full">
                  <div className="hidden sm:flex justify-between items-center pt-2 sm:pt-6 pb-3">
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
                      <CountdownToAuction targetTime={targetTime} />
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row justify-between mt-1">
                    <div className="flex flex-col h-full justify-between items-center">
                      <div className="w-[971px] h-[550px] bg-[#1a1919] rounded-2xl flex justify-center items-center">
                        {isHiddenStartBtn && (
                          <button
                            onClick={startToShow}
                            className="w-[200px] h-[60px] bg-[#323233] text-white text-xl font-medium rounded-2xl"
                          >
                            Start Live
                          </button>
                        )}
                        {roomName && (
                          <>
                            <LiveRoom
                              roomName={roomName}
                              onLeaveEvent={onLeaveEvent}
                            />
                          </>
                        )}
                      </div>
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
                    startLive={startToShow}
                  />
                  <Image
                    src={Creator}
                    alt="Creator"
                    width={173}
                    height={97}
                    className="rounded-xl absolute w-[104px] sm:w-[173px] h-[59px] sm:h-[97px] bottom-2 sm:bottom-[22px] top-2 sm:top-auto left-2 sm:left-[22px] border-[2px] border-[#0CF681]"
                  />
                </div> */}

                      <div className="flex flex-col md:flex-row gap-4 mt-4">
                        <CreatorAssetCarousel
                          // setLoading={setLoading}
                          // setIsAuctionExist={setIsAuctionExist}
                          auctionAssets={auctionAssets}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                      {/* {isChatVisible && <Chat toggleChat={toggleChatVisibility} />} */}
                      <Chat />
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </Suspense>
        </>
      )}
    </>
  );
}
