"use client";

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { FadeLoader } from "react-spinners";

import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import WalletIcon from "@/assets/images/bidder/wallet.svg";

import BidderCarousel from "@/components/ui/carousel/BidderCarousel";
import { Chat } from "@/components/chat/Chat";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { getStreamStatus } from "@/services/streamService";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import { AuctionNfts } from "@/types/index";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  checkAuctionExists,
  getAuctionStartInfo,
} from "@/services/auctionService";
import AuctionStartTimeCountDown from "@/components/auctions/AuctionStartTimeCountDown";
import CountdownToAuction from "@/components/auctions/Countdown";
import { useSocket } from "@/context/SocketContext";

const WalletConnectionButton = dynamic(
  () => import("@/components/ui/WalletConnectionButton"),
  {
    ssr: false,
    loading: () => (
      <button className="flex justify-center items-center w-[292px] h-[48px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full text-white font-bold text-base leading-[21px]">
        <Image
          src={WalletIcon}
          alt="Wallet"
          className="w-[21px] h-[18px] mr-2"
        />
        Loading...
      </button>
    ),
  }
);

export default function BidderViewpage() {
  const [isHiddenShowBtn, setIsHiddenShowBtn] = useState(false);

  const startImmediately = useSelector(
    (state: RootState) => state.auction.startImmediately
  );
  const [loading, setLoading] = useState(true);
  const [isAuctionExist, setIsAuctionExist] = useState(false);

  const liveKitUrl = "wss://inceptiontest-l93sw7n7.livekit.cloud";
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const codec = "vp9";
  const [serverUrl, setServerUrl] = useState("");
  const [roomToken, setRoomToken] = useState("");
  const [authToken, setAuthToken] = useState("");
  const [roomName, setRoomName] = useState("");
  const [username, setUsername] = useState("");

  const [creatorName, setCreatorName] = useState("");
  const [videoContent, setVideoContent] = useState("");
  const [auctionTime, setAuctionTime] = useState<Date>();
  const [isNotAllowChat, setNotAllowChat] = useState(true);
  const [auctionStart, setAuctionStart] = useState(false);
  const [auction, setAuction] = useState<AuctionNfts | null>(null);

  const [auctionEnd, setAuctionEnd] = useState(false);
  const [auctionEndTime, setAuctionEndTime] = useState<Date | string>("");

  const [startDate, setStartDate] = useState();
  const [startTime, setStartTime] = useState();
  const [timezone, setTimezone] = useState();

  const { socket, isSocketConnected } = useSocket();

  useEffect(() => {
    const checkAuctionStatus = async () => {
      const response = await checkAuctionExists();

      if (response) {
        setCreatorName(response.creator_name);
        if (response.isExistsAuction) {
          setAuctionEndTime(response.auctionEndTime);
          setIsAuctionExist(true);
        }
      } else {
        console.error("No response received from checkAuctionExists.");
      }
    };

    checkAuctionStatus();
  }, []);

  // Get Auction Start Date Info
  useEffect(() => {
    const fetchStartInfo = async () => {
      const response = await getAuctionStartInfo();
      if (response && response.length > 0) {
        const { startDate, startTime, timezone, videoContent } = response[0];
        setStartDate(startDate);
        setStartTime(startTime);
        setTimezone(timezone);
        setVideoContent(videoContent);
      }
    };

    fetchStartInfo();
    setLoading(false);
  }, []);

  // Set Auction Start Time
  useEffect(() => {
    if (startImmediately) {
      setAuctionStart(true);
      setAuctionTime(undefined);
    } else if (startDate && startTime && typeof startDate === "string") {
      try {
        const dateTimeStr = `${startDate} ${startTime}`;

        const parsedDate = new Date(dateTimeStr);
        if (isNaN(parsedDate.getTime())) {
          console.error("Invalid date created from:", dateTimeStr);
          return;
        }

        const options = { timeZone: timezone };
        const auctionDateTime = new Date(
          parsedDate.toLocaleString("en-US", options)
        );
        const currentTime = new Date();

        if (currentTime >= auctionDateTime) {
          setAuctionStart(true);
          setAuctionTime(undefined);
        } else {
          setAuctionStart(false);
          setAuctionTime(auctionDateTime);
        }
      } catch (error) {
        console.error("Error parsing date:", error);
        setAuctionStart(true);
        setAuctionTime(undefined);
      }
    }
  }, [startImmediately, startDate, startTime, timezone]);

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

  useEffect(() => {
    console.log("Out of Socket Initization");
    if (isSocketConnected && socket) {
      console.log("Socket is initialized in Bidder Page");
      socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
        console.log(
          "isNotAllowChat with ChatVisibilityChanged:",
          isNotAllowChat
        );
        setNotAllowChat(isNotAllowChat);
      });
    } else {
      console.warn("Socket is not initialized");
    }
    return () => {
      if (socket) {
        socket.disconnect();
      }
    };
  }, [isSocketConnected, socket]);

  useEffect(() => {
    console.log("IsNotAllowChat:", isNotAllowChat);
  }, [isNotAllowChat]);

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
              <div className="flex flex-col min-h-[calc(100vh-249px)] relative justify-center">
                {auctionStart ? (
                  <div className="flex justify-center items-center max-w-[1280px] mx-auto">
                    <main className="w-[343px] sm:w-full pt-1 sm:pt-8">
                      <div className="hidden sm:flex justify-between items-center">
                        <div className="flex items-center justify-between w-[971px]">
                          <p className="text-black text-4xl font-medium leading-[47px]">
                            {creatorName}- {videoContent}
                          </p>
                          {auctionEndTime && (
                            <div className="flex items-center">
                              <div className="text-lg font-bold mr-2">
                                {auctionEnd ? (
                                  <>Auction Ended</>
                                ) : (
                                  <>Time Left:</>
                                )}{" "}
                              </div>
                              <CountdownToAuction
                                targetTime={auctionEndTime}
                                setChangeAuctionStatus={setAuctionEnd}
                              />
                            </div>
                          )}
                        </div>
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
                                disabled={auctionEnd}
                                className={`w-[200px] h-[60px] bg-[#323233] text-white text-xl font-medium rounded-2xl ${
                                  auctionEnd
                                    ? "bg-gray-500 cursor-not-allowed"
                                    : "bg-red-500 hover:bg-red-600"
                                }`}
                              >
                                Show Live
                              </button>
                            )}
                            {roomName && (
                              <LiveRoom
                                roomName={roomName}
                                firstName={"user"}
                                onLeaveEvent={onLeaveEvent}
                              />
                            )}
                          </div>
                          <BidderCarousel setAuctionEnd={setAuctionEnd} />
                        </div>

                        <div className="flex flex-col items-center gap-3 sm:gap-4 ml-5">
                          {isNotAllowChat && <Chat />}
                          <WalletConnectionButton
                            isNotAllowChat={isNotAllowChat}
                          />
                        </div>
                      </div>
                    </main>
                  </div>
                ) : (
                  <>
                    {!auctionStart && auctionTime ? (
                      <>
                        <div className="flex items-center justify-center gap-1">
                          <AuctionStartTimeCountDown
                            targetTime={auctionTime as Date}
                            setChangeAuctionStatus={setAuctionStart}
                          />
                        </div>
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
                    ) : null}
                  </>
                )}
              </div>
            </Suspense>
          ) : (
            <div className="w-screen min-h-[calc(100vh-262px)] flex justify-center items-center px-4">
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
