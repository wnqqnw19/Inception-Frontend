import React, { useEffect, useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import { AuctionNFT, NFTAsset } from "@/types";

interface WinnerNotifyModalProps {
  onClose: () => void;
  nftAssets: AuctionNFT[];
  receivedMetadataURL?: string;
  isWinner: boolean;
}

export const WinnerNotifyModal = ({
  onClose,
  receivedMetadataURL,
  nftAssets,
  isWinner,
}: WinnerNotifyModalProps) => {
  const [auctoinAssets, setAuctionAssets] = useState<AuctionNFT[]>([]);
  const [metadataURL, setMetadataURL] = useState("");
  const [isAuctionWinner, setIsAuctionWinner] = useState(false);

  const handleConfirmClick = async () => {
    onClose();
  };

  useEffect(() => {
    setAuctionAssets(nftAssets);
  }, [nftAssets]);

  useEffect(() => {
    console.log("Received MetadataURL", receivedMetadataURL);
    setMetadataURL(receivedMetadataURL as string);
  }, [receivedMetadataURL]);

  useEffect(() => {
    setIsAuctionWinner(isWinner);
  }, [isWinner]);

  useEffect(() => {
    console.log(auctoinAssets);
    console.log("Is this Winner?", isAuctionWinner);
    console.log("Metadata URL:", metadataURL);
  }, [auctoinAssets, isAuctionWinner, metadataURL]);

  return (
    <>
      <div className="w-full h-full flex justify-center items-center relative">
        <div className="flex flex-col justify-center items-center bg-white rounded-2xl border relative">
          <button
            className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
            onClick={onClose}
          >
            <Image
              src={ModalCancelIcon}
              alt="Cancel Modal"
              width={20}
              height={20}
            />
          </button>

          <div className="flex flex-col items-start gap-14 px-10 pt-16 pb-8">
            <div className="flex justify-center w-full">
              {isWinner && (
                <h2 className="text-5xl font-bold text-center">
                  Congratulations!
                </h2>
              )}
            </div>

            <div className="flex flex-col gap-5 min-w-[700px] min-h-[300px] justify-between">
              <div className="w-full h-full flex justify-center items-center">
                {isWinner ? (
                  <>
                    {metadataURL ? (
                      <div className="text-2xl font-medium text-center max-w-[500px] leading-[2.5rem] flex flex-col gap-1">
                        <p>
                          {" "}
                          You are the{" "}
                          <span className="font-bold">winning bidder</span>{" "}
                        </p>
                        <p>
                          {" "}
                          {auctoinAssets[0]?.nft?.assets
                            ?.map((asset) => asset.title)
                            .join(" and ")}{" "}
                          You've received Metadata URL! <br></br> {metadataURL}
                        </p>
                      </div>
                    ) : (
                      <div className="text-2xl font-medium text-center max-w-[500px] leading-[2.5rem] flex flex-col gap-1">
                        <p>
                          {" "}
                          You are the{" "}
                          <span className="font-bold">winning bidder</span>{" "}
                        </p>
                        <p>
                          {" "}
                          {auctoinAssets[0]?.nft?.assets
                            ?.map((asset) => asset.title)
                            .join(" and ")}{" "}
                          Assets will be transferred to your account within 30
                          minutes
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-2xl font-medium text-center max-w-[500px] leading-[2.5rem] flex flex-col gap-1">
                    <p>
                      Sorry! You are not a Winner. Good luck in your Auction!
                    </p>
                  </div>
                )}
              </div>
              <div className="flex justify-end gap-3">
                <button
                  onClick={handleConfirmClick}
                  className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[180px] h-[53px] py-4 px-8 rounded-full text-base font-bold"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
