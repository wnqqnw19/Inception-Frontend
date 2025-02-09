"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { FadeLoader } from "react-spinners";
import io, { Socket } from "socket.io-client";
import { useAccount, useConnect, useDisconnect } from "wagmi";

import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import WalletIcon from "@/assets/images/bidder/wallet.svg";

import BidderCarousel from "@/components/ui/carousel/BidderCarousel";
import { Chat } from "@/components/chat/Chat";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { getStreamStatus } from "@/services/streamService";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import CustomToast from "@/components/ui/CustomToast";
import CountdownToAuction from "@/components/auctions/Countdown";
import { fetchAuctionData, getAssetForAuction } from "@/api/asset";
import { Assets, Auction } from "@/types/index";

export default function BidderViewpage() {
  const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [isHiddenShowBtn, setIsHiddenShowBtn] = useState(false);

  const [loading, setLoading] = useState(true);
  const [isAuctionExist, setIsAuctionExist] = useState(true);

  const liveKitUrl = "wss://inceptiontest-l93sw7n7.livekit.cloud";
  const socketServerUrl = process.env.NEXT_PUBLIC_WEBSOCKET_URL;
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const codec = "vp9";
  let socket: Socket | null = null;

  const [serverUrl, setServerUrl] = useState("");
  const [roomToken, setRoomToken] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [roomName, setRoomName] = useState("");
  const [streamType, setStreamType] = useState<number>(0);
  const [username, setUsername] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [videoContent, setVideoContent] = useState("");
  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);

  const [auctionTime, setAuctionTime] = useState<Date>();

  const [errors, setErrors] = useState<string | null>(null);
  const [auctionId, setAuctionId] = useState("1");
  const [isNotAllowChat, setNotAllowChat] = useState(true);
  const [auctionStart, setAuctionStart] = useState(false);
  const [auction, setAuction] = useState<Auction | null>(null);

  const [bidderNum, setBidderNum] = useState(0);
  const [currentBid, setCurrentBid] = useState(0);
  const [highestBidder, setHighestBidder] = useState("");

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
    socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
      setNotAllowChat(isNotAllowChat);
    });

    // Listen for blockchain events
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
      // Show toast notification for new bid
      toast.success(
        `New bid placed: ${data.highestBid} by ${data.highestBidder.slice(
          0,
          6
        )}...`
      );
      // Update auction data
      // fetchAuctionData(data.auctionId);
    });

    socket.on("blockchain:auctionEnded", (data) => {
      console.log("Auction ended:", data);
      toast.success(`Auction ended! Winner: ${data.winner.slice(0, 6)}...`);
      // Update auction status
      setAuctionStart(false);
      // Refresh auction data
      // fetchAuctionData(data.auctionId);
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
          console.error("Token not found");
          return;
        }

        const assets = await getAssetForAuction();
        if (assets != null) {
          const cleanedAssets = assets.map((auction: any) => {
            const {
              firstName,
              lastName,
              video_content,
              start_date,
              start_time,
              timezone,
              ...rest
            } = auction;
            setFirstName(firstName);
            setLastName(lastName);
            setVideoContent(video_content);

            const targetTime = new Date(
              new Date(`${start_date} ${start_time}`).toLocaleString("en-US", {
                timeZone: timezone,
              })
            );

            setAuctionTime(targetTime);
            return rest;
          });

          setAuctionAssets(assets);
        } else {
          setIsAuctionExist(false);
          toast.custom((t) => (
            <CustomToast t={t} message="No Assets for Auction!" />
          ));
        }

        setLoading(false);

        const videoType = assets[0]?.video_type;
        if (videoType !== undefined) {
          setStreamType(videoType);
        }

        setAuctionAssets(assets);
        setLoading(false);
      } catch (error: any) {
        setErrors(error.message);
        setLoading(false);
      }
    };
    fetchAssets();
  }, []);

  useEffect(() => {
    fetch(`${API_BASE_URL}/auction/${auctionId}`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setAuction(data));

    const interval = setInterval(() => {
      fetch(`${API_BASE_URL}/auction/${auctionId}`, {
        method: "GET",
        headers: {
          "ngrok-skip-browser-warning": "69420",
          "Content-Type": "application/json",
        },
      })
        .then((res) => res.json())
        .then((data) => setAuction(data));
    }, 5000);

    return () => clearInterval(interval);
  }, [auctionId]);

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

  return (
    <>
      {loading ? (
        <div className="w-full min-h-[calc(100vh-249px)] bg-white flex items-center justify-center">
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
              <div className="flex flex-col min-h-[calc(100vh-249px)] relative">
                {auctionStart ? (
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
                            <p className="text-xs leading-4 font-semibold">
                              3K+
                            </p>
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
                            {roomName && (
                              <LiveRoom
                                roomName={roomName}
                                firstName={firstName}
                                onLeaveEvent={onLeaveEvent}
                              />
                            )}
                          </div>
                          <BidderCarousel
                            auctionAssets={auctionAssets}
                            bidderNum={bidderNum}
                          />
                        </div>

                        <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                          {isNotAllowChat && <Chat />}
                          {isNotAllowChat ? (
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
                ) : (
                  <>
                    {" "}
                    <CountdownToAuction
                      targetTime={auctionTime as Date}
                      setAuctionStart={setAuctionStart}
                    />
                    {auction?.mediaUrl ? (
                      auction?.mediaType === "video" ? (
                        <video
                          controls
                          className="max-w-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[70%] z-0"
                        >
                          <source
                            src={`${API_BASE_URL}${auction?.mediaUrl}`}
                            type="video/mp4"
                          />
                        </video>
                      ) : (
                        <img
                          src={`${API_BASE_URL}${auction?.mediaUrl}`}
                          alt="Uploaded Media"
                          className="max-w-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[70%] z-0"
                        />
                      )
                    ) : (
                      <p></p>
                    )}
                  </>
                )}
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
