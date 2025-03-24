"use client";

import Image from "next/image";
import React, { Suspense, useEffect, useState } from "react";
import MdiEye from "@/assets/images/bidder/mdi_eye.png";
import { FadeLoader } from "react-spinners";
import { generateRoomId } from "@/utils/client";
import { endStream } from "@/services/streamService";
import LiveRoom from "@/components/live-stream/creator/LiveRoom";
import { Chat } from "@/components/chat/Chat";
import { CustomSpinner } from "@/components/ui/CustomSpinner";
import {
  getAssetForAuction,
  getNFTsForCreator,
  saveLiveVideoIpfsUrl,
} from "@/api/asset";
import CustomToast from "@/components/ui/CustomToast";
import toast from "react-hot-toast";
import CreatorAssetCarousel from "@/components/ui/carousel/CreatorCarousel";
import { useSocket } from "@/context/SocketContext";
import { AuctionNFT, NFTAsset } from "@/types";
import { RootState } from "@/redux/store";
import { useSelector } from "react-redux";
import { checkCreatorAuctionStatus } from "@/services/auctionService";
import CountdownToAuction from "@/components/auctions/Countdown";

interface newGroup {
  groupId: number;
  price: string;
  priceUnit: string;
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

interface Auction {
  id: string;
  mediaUrl?: string;
  mediaType?: string;
  isLive: boolean;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export default function CreatorViewpage() {
  const { socket, isSocketConnected } = useSocket();
  const [isVisibleChat, setVisibleChat] = useState(true);
  const [isNotAllowChat, setNotAllowChat] = useState(true);

  const [roomName, setRoomName] = useState("");
  const [isHiddenStartBtn, setIsHiddenStartBtn] = useState(true);
  const [loading, setLoading] = useState(true);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [isAuctionExist, setIsAuctionExist] = useState(true);
  const [auctionEnd, setAuctionEnd] = useState(false);
  const [errors, setErrors] = useState<string | null>(null);
  const [auctionAssets, setAuctionAssets] = useState<Assets[]>([]);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [videoContent, setVideoContent] = useState("");

  const [auctionId, setAuctionId] = useState("");
  const [nftTokenId, setNftTokenId] = useState("");
  const [auction, setAuction] = useState<Auction | null>(null);
  const [auctionEndTime, setAuctionEndTime] = useState<Date | string>("");
  const [file, setFile] = useState<File | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<"video" | "image" | null>(
    null
  );

  const [nft, setNft] = useState<AuctionNFT[]>([]);

  const [textForUploadMedia, setTextForUploadMedia] = useState<string>(
    "Choose a media file to showcase to the buyer."
  );

  useEffect(() => {
    const checkAuctionStatus = async () => {
      const response = await checkCreatorAuctionStatus();
      if (response) {
        if (response.isExistsAuction) {
          setIsAuctionExist(true);
          setAuctionEndTime(response.auctionEndTime);
          setLoading(false);
        } else {
          setIsAuctionExist(false);
          setLoading(false);
        }
      } else {
        console.error("No response received from checkAuctionExists.");
      }
    };

    checkAuctionStatus();
  }, []);

  useEffect(() => {
    if (isSocketConnected && socket) {
      socket.on("chatVisibilityChanged", ({ isNotAllowChat }) => {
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
    if (isAuctionExist) {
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
    }
  }, [isAuctionExist]);

  const toggleChat = () => {
    const newAllowChat = !isNotAllowChat;
    if (socket) {
      socket.emit("toggleChat", { auctionId, isNotAllowChat: newAllowChat });
    }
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];

    if (!selectedFile) return;
    setFile(selectedFile);

    const objectUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(objectUrl);
    setPreviewType(selectedFile.type.startsWith("video") ? "video" : "image");
  };

  const handleUploadMedia = async () => {
    if (!file) return;

    setUploadLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("auctionId", auctionId);
    formData.append("fileType", file.type);
    try {
      const response = await fetch(`${API_BASE_URL}/auction/uploadMedia`, {
        method: "POST",
        headers: {
          "ngrok-skip-browser-warning": "69420",
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Failed to upload media.");
      }

      const data = await response.json();

      setAuction((prev) =>
        prev
          ? {
              ...prev,
              mediaUrl: data.mediaUrl,
              mediaType: data.mediaType,
            }
          : null
      );
      setTextForUploadMedia("Uploaded Media Successfully!");
      setUploadLoading(false);
      setPreviewUrl(null);
      setFile(null);
    } catch (error: any) {
      console.error(error.message);
      return false;
    }
  };

  return (
    <>
      {loading ? (
        <div className="w-full min-h-[calc(100vh-262px)] bg-white flex items-center justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <>
          <Suspense
            fallback={
              <FadeLoader height={10} width={3} radius={1} color="#36d7b7" />
            }
          >
            <div className="relative flex flex-col w-full flex-grow">
              <div className="flex justify-center items-center max-w-[1280px] mx-auto h-full">
                <main className="w-[375px] sm:w-full py-1 sm:py-2 h-full">
                  <div className="flex flex-col sm:flex-row justify-start sm:justify-between items-center pt-2 sm:pt-6 pb-3">
                    <div className="flex items-center justify-between w-full md:w-[971px] px-3">
                      <p className="text-black text-2xl sm:text-4xl font-medium leading-8 sm:leading-[47px]">
                        {firstName &&
                          `${firstName} ${lastName}- ${videoContent}`}
                      </p>
                      {auctionEndTime && (
                        <div className="flex items-center">
                          <div className="text-lg font-bold">
                            {auctionEnd ? <>Auction Ended</> : <>Time Left:</>}{" "}
                          </div>
                          <CountdownToAuction
                            targetTime={auctionEndTime}
                            setChangeAuctionStatus={setAuctionEnd}
                          />
                        </div>
                      )}
                    </div>
                    <div className="w-full flex justify-end px-3">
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
                          <p className="text-white font-normal sm:font-medium text-base sm:text-xl leading-[26px]">
                            Live
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col lg:flex-row justify-between mt-1 px-2 sm:px-0">
                    <div className="flex flex-col h-full justify-between items-center">
                      <div className="w-full lg:w-[971px] h-[550px] bg-[#1a1919] rounded-2xl flex gap-10 justify-center items-center">
                        {isHiddenStartBtn && (
                          <button
                            onClick={startToShow}
                            disabled={!isAuctionExist}
                            className={`w-[200px] h-[60px] bg-[#323233] text-white text-xl font-medium rounded-2xl ${
                              isAuctionExist
                                ? "bg-red-500 hover:bg-red-600"
                                : "bg-gray-500 cursor-not-allowed"
                            }`}
                          >
                            Start Live
                          </button>
                        )}
                        {/* <div className="flex flex-col gap-3 justify-center items-center">
                          {previewUrl && (
                            <div className="mt-4">
                              <p className="text-gray-500 mb-3">Preview:</p>
                              {previewType === "video" ? (
                                <video
                                  controls
                                  className="w-[450px] h-[350px] max-w-md rounded-md"
                                >
                                  <source src={previewUrl} type="video/mp4" />
                                </video>
                              ) : (
                                <img
                                  src={previewUrl}
                                  alt="Preview"
                                  className="w-[450px] h-[350px] max-w-md rounded-md"
                                />
                              )}
                            </div>
                          )}
                          <div className="flex flex-row gap-1">
                            <div className="flex flex-col gap-1 items-end">
                              {!file && (
                                <label
                                  htmlFor="upload media"
                                  className="text-white"
                                >
                                  {textForUploadMedia}
                                </label>
                              )}
                              <input
                                type="file"
                                accept="image/*,video/*"
                                className="w-[200px] pt-4"
                                onChange={handleFileChange}
                              />
                            </div>

                            {file && (
                              <button
                                className="text-cyan-400 text-center text-lg font-medium py-1 rounded-2xl w-[180px] h-[50px] bg-[#323233] cursor-pointer flex justify-center items-center gap-3"
                                onClick={handleUploadMedia}
                              >
                                Upload Media
                                {uploadLoading && (
                                  <svg
                                    className="animate-spin -ml-1 h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                  >
                                    <circle
                                      className="opacity-25"
                                      cx="12"
                                      cy="12"
                                      r="10"
                                      stroke="currentColor"
                                      strokeWidth="4"
                                    ></circle>
                                    <path
                                      className="opacity-75"
                                      fill="currentColor"
                                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                    ></path>
                                  </svg>
                                )}
                              </button>
                            )}
                          </div>
                        </div> */}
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

                      {isAuctionExist ? (
                        <div className="flex flex-col md:flex-row gap-4 mt-4">
                          <CreatorAssetCarousel setNftTokenId={setNftTokenId} />
                        </div>
                      ) : (
                        <div className="text-xl font-semibold py-4">
                          No NFT for Auction!
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center gap-3 sm:gap-4 sm:ml-5 py-2 sm:py-0">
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
