"use client";

import Image from "next/image";
import { Suspense, useEffect, useState } from "react";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import WalletIcon from "@/assets/images/bidder/wallet.svg";
import CustomBidModal from "@/components/modal/CustomBidModal";
import AuctionItemDetailCard from "@/components/modal/AuctionItemDetailCard";
import { FadeLoader } from "react-spinners";
import BidderCarousel from "@/components/ui/carousel/BidderCarousel";
import { useRouter } from "next/navigation";
import { Chat } from "@/components/chat/Chat";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { getStreamStatus } from "@/services/streamService";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import { getAssetForAuction } from "@/api/asset";
import toast from "react-hot-toast";
import CustomToast from "@/components/ui/CustomToast";
import io, { Socket } from "socket.io-client";

import { useAccount, useConnect, useDisconnect } from "wagmi";

type Assets = {
  auctionId: number;
  live_duration: number;
  bidding_duration: {
    value: number;
    unit: string;
  };
  groups: {
    groupId: number;
    price: string;
    priceType: string;
    asset: { id: number }[];
    pinned?: boolean;
  }[];
};

export default function BidderViewpage() {
  const router = useRouter();
  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();

  const [isAuctionModalOpen, setIsAuctionModalOpen] = useState(false);
  const [isCustomBidModalOpen, setIsCustomBidModalOpen] = useState(false);
  const [isHiddenShowBtn, setIsHiddenShowBtn] = useState(false);

  const [isLoading, setIsLoading] = useState(true);
  const [isAuctionExist, setIsAuctionExist] = useState(true);

  const liveKitUrl = "wss://inceptiontest-l93sw7n7.livekit.cloud";
  const socketServerUrl = "https://5e08-95-217-32-235.ngrok-free.app";
  // let token = localStorage.getItem("participantToken") || "";
  const codec = "vp9";
  let socket: Socket | null = null;

  const [serverUrl, setServerUrl] = useState("");
  const [roomToken, setRoomToken] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [roomName, setRoomName] = useState("");
  const [streamType, setStreamType] = useState<number>(0);
  const [username, setUsername] = useState("");

  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [videoContent, setVideoContent] = useState("");

  const [errors, setErrors] = useState<string | null>(null);
  const [auctionId, setAuctionId] = useState("001");
  const [isChatVisible, setIsChatVisible] = useState(true);

  useEffect(() => {
    socket = io(socketServerUrl, {
      transports: ["websocket"],
      extraHeaders: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

    socket.on("connect", () => {
      console.log("Connected to WebSocket server in Bidder Page:", socket?.id);
    });

    socket.emit("joinAuction", auctionId);

    socket.on("chatVisibilityChanged", ({ isChatVisible }) => {
      setIsChatVisible(isChatVisible);
    });

    return () => {
      if (socket) {
        socket.disconnect();
        console.log("Disconnected from WebSocket server in Bidder Page:");
      }
    };
  }, []);

  useEffect(() => {
    const fetchAssets = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          console.log("Token not found");
          return;
        }

        const assets = await getAssetForAuction();

        console.log(assets)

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

        setIsLoading(false);

        const videoType = assets[0]?.video_type;

        if (videoType !== undefined) {
          setStreamType(videoType);
        }

        setAuctionAssets(assets);
        setIsLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setIsLoading(false);
      }
    };

    fetchAssets();
  }, []);

  const handleShowLive = () => {
    (async () => {
      try {
        const stream = await getStreamStatus();
        setServerUrl(stream.serverUrl);
        setRoomName(stream.roomname);
        setRoomToken(stream.roomToken);
        setAuthToken(stream.authToken);
        setUsername(stream.owner);
      } catch (error) {
        console.error("Error getting stream status:", error);
      }
    })();
    setIsHiddenShowBtn(true);
  };

  const onLeaveEvent = () => {
    setRoomName("");
    setIsHiddenShowBtn(false);
  };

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
    <>
      {isLoading ? (
        <div className="w-screen h-screen bg-white flex items-center justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <>
          {isAuctionExist ? (
            <Suspense
              fallback={
                <FadeLoader height={10} width={3} radius={1} color="#36d7b7" />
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
                        {firstName} {lastName}- {videoContent}
                      </p>
                      <div className="flex gap-[7px]">
                        <div className="flex justify-between items-center pt-[2px] pr-1 pb-[2px] pl-1">
                          <Image
                            src={MdiEye}
                            alt="Eye"
                            width={16}
                            height={16}
                          />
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
                              <Image
                                src={MdiEye}
                                alt="Eye"
                                width={16}
                                height={16}
                              />
                              <p className="text-xs leading-4 font-semibold">
                                3K+
                              </p>
                            </div>
                            <div className="bg-[#F70000] border rounded-[100px] w-[60px] h-5 text-center">
                              <p className="text-white font-medium text-[14px] leading-[18px]">
                                Live
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="w-[971px] h-[550px] bg-[#1a1919] rounded-2xl flex justify-center items-center">
                          {!isHiddenShowBtn && (
                            <button
                              onClick={handleShowLive}
                              className="w-[200px] h-[60px] bg-[#323233] text-white text-xl font-medium rounded-2xl"
                            >
                              Show Live
                            </button>
                          )}
                          {/* <Countdown /> */}
                          {roomName && (
                            <LiveRoom
                              roomName={roomName}
                              firstName={firstName}
                              onLeaveEvent={onLeaveEvent}
                            />
                          )}
                          {/* {roomName && (
                            <>
                              {streamType === 2 ? (
                                <LiveRoom
                                  roomName={roomName}
                                  onLeaveEvent={onLeaveEvent}
                                />
                              ) : (
                                <LiveStreamViewer
                                  serverUrl={serverUrl}
                                  roomName={roomName}
                                  roomToken={roomToken}
                                  authToken={authToken}
                                />
                                <LiveViewerImpl
                                  room={room}
                                  serverUrl={serverUrl}
                                  roomName={roomName}
                                  roomToken={roomToken}
                                  participantName={username}
                                  region=""
                                  hq={true}
                                  codec="vp8"
                                />
                              )}
                            </>
                          )} */}
                        </div>

                        {/* <div className="flex flex-col sm:flex-row gap-6 relative"> */}
                        {/* <BidderVideoStream />
                          <Image
                            src={Creator}
                            alt="Creator"
                            width={173}
                            height={97}
                            className="rounded-xl absolute w-[104px] sm:w-[173px] h-[59px] sm:h-[97px] top-2 sm:top-[22px] left-2 sm:left-[22px] border-[2px] border-[#0CF681]"
                          /> */}
                        {/* </div> */}

                        <BidderCarousel auctionAssets={auctionAssets} />
                      </div>

                      <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                        {isChatVisible && <Chat />}
                        {isChatVisible ? (
                          <>
                            {isConnected ? (
                              <button
                                onClick={disconnect as any}
                                className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
                              >
                                {" "}
                                <Image
                                  src={WalletIcon}
                                  alt="Wallet"
                                  className="w-[21px] h-[18px] mr-2"
                                />
                                DisConnect wallet
                              </button>
                            ) : (
                              <button
                                onClick={() =>
                                  connect({ connector: connectors[2] })
                                }
                                className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
                              >
                                {" "}
                                <Image
                                  src={WalletIcon}
                                  alt="Wallet"
                                  className="w-[21px] h-[18px] mr-2"
                                />
                                Connect wallet
                              </button>
                            )}
                          </>
                        ) : (
                          <>
                            {isConnected ? (
                              <button
                                onClick={disconnect as any}
                                className="flex justify-center items-center absolute z-50 top-[30px] right-[30px] w-[220px] h-[46px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
                              >
                                {" "}
                                <Image
                                  src={WalletIcon}
                                  alt="Wallet"
                                  className="w-[21px] h-[18px] mr-2"
                                />
                                DisConnect wallet
                              </button>
                            ) : (
                              <button
                                onClick={() =>
                                  connect({ connector: connectors[2] })
                                }
                                className="flex justify-center items-center z-50 top-[30px] right-[30px] w-[220px] h-[46px]  bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]"
                              >
                                {" "}
                                <Image
                                  src={WalletIcon}
                                  alt="Wallet"
                                  className="w-[21px] h-[18px] mr-2"
                                />
                                Connect wallet
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </main>
                </div>
              </div>
            </Suspense>
          ) : (
            <div className="w-screen h-screen flex justify-center items-center">
              <p className="text-black text-xl font-normal">
                No Auction. Please wait until the Next Auction
              </p>
            </div>
          )}
        </>
      )}
    </>
  );
}
