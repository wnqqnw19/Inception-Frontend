import React, { useEffect } from "react";
import { useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import { getAuctionNFTById } from "@/api/asset";
import { AuctionNFT } from "@/types";

interface EndAuctionModalProps {
  auctionId: string;
  onClose: () => void;
}
export const EndAuctionModal = ({
  auctionId,
  onClose,
}: EndAuctionModalProps) => {
  const [auctionNft, setAuctionNft] = useState<AuctionNFT[]>([]);

  useEffect(() => {
    const fetchAuctionNft = async () => {
      const auctionNftById = await getAuctionNFTById(auctionId);
      setAuctionNft(auctionNftById);
    };

    fetchAuctionNft();
  }, [auctionId]);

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

          <div className="flex flex-col items-start gap-6 px-10 py-12">
            <div className="flex justify-center w-full">
              <h2 className="text-2xl font-bold text-center">
                Finalize Auction Metadata
              </h2>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex flex-col gap-2 divide-y divide-gray">
                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Name:
                  </label>
                  <p className="text-base max-w-[500px]">
                    {" "}
                    [Name of Artwork/song given after auction] by [Asset Creator
                    NAME FROM SIGNUP]
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Description:
                  </label>
                  <p className="text-base max-w-[500px]">
                    A unique Spark capturing the live [category e.g., Art] video
                    by [Asset Creator NAME FROM SIGNUP] on [Date Video/Auction
                    Started]
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Image:
                  </label>
                  <p className="text-base max-w-[500px]">
                    [image associated with the user's inceptionlive.com account]
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    File:
                  </label>
                  <p className="text-base max-w-[500px]">
                    [.mp4 wherever it is stored IPFS?]
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Exclusivity:
                  </label>
                  <p className="text-base max-w-[500px]">
                    [Non-exclusive(Exclusive if limited or just 1)] (fromsetup)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Transfer Type:
                  </label>
                  <p className="text-base max-w-[500px]">
                    License (fixed for this asset type)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Duration:
                  </label>
                  <p className="text-base max-w-[500px]">
                    Unlimited (fixed for this asset type)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Geography:
                  </label>
                  <p className="text-base max-w-[500px]">
                    Worldwide (fixed for this asset type)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Transferability:
                  </label>
                  <p className="text-base max-w-[500px]">
                    Yes (fixed for this asset type)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Template:
                  </label>
                  <p className="text-base max-w-[500px]">
                    Spark Non-Exclusive License v.1 (with IPFS link) (fixed for
                    this asset type)
                  </p>
                </div>

                <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                  <label className="text-base font-bold min-w-[150px]">
                    Creator Royalties:
                  </label>
                  <p className="text-base max-w-[500px]">[5%]</p>
                </div>
              </div>

              <div className="flex justify-end">
                <button className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[216px] h-[53px] py-4 px-8 rounded-full text-base font-bold">
                  Transfer
                  {true && (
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
