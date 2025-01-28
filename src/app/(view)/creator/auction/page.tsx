"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import { FadeLoader } from "react-spinners";
import { generateRoomId } from "@/utils/client";
import { endStream } from "@/services/streamService";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { Chat } from "@/components/chat/Chat";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import { getAssetForAuction } from "@/api/asset";
import CustomToast from "@/components/ui/CustomToast";
import toast from "react-hot-toast";
import CreatorAssetCarousel from "@/components/ui/carousel/CreatorCarousel";
import io, { Socket } from "socket.io-client";

interface newGroup {
  groupId: number;
  price: string;
  asset: { id: number }[];
  pinned?: boolean;
}
interface Assets {
  auctionId: number;
  live_duration: number;
  bidding_duration: {
    value: number;
    unit: string;
  };
  groups: newGroup[];
}

const serverUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL;

let socket: Socket;

export default function CreatorViewpage() {
  const [isVisibleChat, setVisibleChat] = useState(true);
  const [isNotAllowChat, setNotAllowChat] = useState(true);

  const [roomName, setRoomName] = useState("");
  const [isHiddenStartBtn, setIsHiddenStartBtn] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isAuctionExist, setIsAuctionExist] = useState(true);
  const [errors, setErrors] = useState<string | null>(null);
  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [videoContent, setVideoContent] = useState("");
  const [auctionId, setAuctionId] = useState("001");

  useEffect(() => {
    socket = io(serverUrl, {
      transports: ["websocket"],
      extraHeaders: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

    socket.on("connect", () => {
      console.log("Connected to WebSocket server in Creator Page:", socket?.id);
    });

    socket.emit("joinAuction", auctionId);

    socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
      setNotAllowChat(isNotAllowChat);
    });

    return () => {
      socket.disconnect();
    };
  }, [auctionId]);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const assets = await getAssetForAuction();
        if (assets != null) {
          const cleanedAssets = assets.map((auction: any) => {
            const { firstName, lastName, video_content, ...rest } = auction;
            setFirstName(firstName);
            setLastName(lastName);
            setVideoContent(video_content);
            return rest;
          });

          setAuctionAssets(cleanedAssets);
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

  const toggleChat = () => {
    const newAllowChat = !isNotAllowChat;
    socket.emit("toggleChat", { auctionId, isNotAllowChat: newAllowChat });
  };

  const handleVisibleChat = () => {
    setVisibleChat((prevState) => !prevState);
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
            <div className="relative flex flex-col h-auto mt-[70px] sm:mt-[100px] w-full flex-grow">
              <div className="flex justify-center items-center max-w-[1280px] mx-auto h-full">
                <main className="w-[375px] sm:w-full pt-1 sm:pt-2 h-full">
                  <div className="hidden sm:flex justify-between items-center pt-2 sm:pt-6 pb-3">
                    <p className="text-black text-4xl font-medium leading-[47px]">
                      {firstName && `${firstName} ${lastName}- ${videoContent}`}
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
                              firstName={firstName}
                              onLeaveEvent={onLeaveEvent}
                            />
                          </>
                        )}
                      </div>

                      <div className="flex flex-col md:flex-row gap-4 mt-4">
                        <CreatorAssetCarousel auctionAssets={auctionAssets} />
                      </div>
                    </div>

                    <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                      {isNotAllowChat && isVisibleChat ? (
                        <Chat
                          toggleChat={toggleChat}
                          onVisibleChatChange={handleVisibleChat}
                        />
                      ) : (
                        <div className="absolute cursor-pointer bottom-4 right-9 w-[150px] h-[45px] rounded-xl text-center flex justify-center items-center border border-gray-600 text-black">
                          {!isNotAllowChat && (
                            <p
                              className="text-base font-medium"
                              onClick={toggleChat}
                            >
                              Allow Chat
                            </p>
                          )}
                          {!isVisibleChat && (
                            <p
                              className="text-base font-medium"
                              onClick={handleVisibleChat}
                            >
                              Show Chat
                            </p>
                          )}
                        </div>
                      )}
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
