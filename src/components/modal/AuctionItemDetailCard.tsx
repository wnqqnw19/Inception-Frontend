import Image from "next/image";
import VideoIcon from "@/assets/images/bidder/mid-video.svg";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import { NFTAsset } from "@/types";
import { useEffect } from "react";
import { ethers } from "ethers";

interface AuctionItemDetailCardProps {
  onClose: () => void;
  onBidNow: () => void;
  nftAssets: NFTAsset[];
  // selectedAuctionId: number;
  currentBidPrice: number;
  paymentToken: string;
  // endtime: string;
  // totalBids: number;
}

const AuctionItemDetailCard: React.FC<AuctionItemDetailCardProps> = ({
  onClose,
  onBidNow,
  // selectedAuctionId,
  currentBidPrice,
  paymentToken,
  nftAssets,
  // endtime,
  // totalBids,
}) => {
  useEffect(() => {
    console.log(nftAssets);
    console.log("Payment Token:", paymentToken);
    console.log("Currenet Bid:", currentBidPrice);
  }, [nftAssets, paymentToken, currentBidPrice]);

  return (
    <div className="w-full h-full flex justify-center items-center">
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

        <div className="flex flex-col items-center gap-2 w-fit h-full rounded-2xl bg-white px-8 py-10 mt-5">
          <div className="flex gap-2">
            {nftAssets.map((asset, index) => {
              if (asset.type.includes("copyright"))
                return (
                  <div
                    className="flex flex-col items-center px-2 py-5 gap-1 border border-gray rounded-xl max-w-[250px]"
                    key={index}
                  >
                    {" "}
                    <div className="w-[40px] h-[40px] rounded-[10px] border border-[#ff0000] text-center flex items-center justify-center">
                      <p className="text-[#ff8c27] font-semibold text-[23px]">
                        IP
                      </p>
                    </div>
                    <p className="text-xl font-bold leading-8 text-center">
                      {asset.title}
                    </p>
                    <div className="flex flex-col gap-2">
                      <p className="text-base text-center leading-6 font-normal text-[#707070]">
                        Copyright rights to the song created live. See specific
                        rights and restrictions below.
                      </p>
                      <div className="flex flex-col gap-2">
                        {/* <div className="flex flex-col items-center text-center">
                          {asset?.included_right && (
                            <a
                              href="#"
                              className="text-sm leading-[21px] font-normal text-[#0088D1] underline decoration-2"
                            >
                              Included Rights{" "}
                            </a>
                          )}
                          {asset?.custom_copyright && (
                            <a
                              href="#"
                              className="bg-gradient-to-r from-[#F26423] to-[#FEE403] underline decoration-2 decoration-[#EF6C00] underline-offset-2 inline-block text-transparent bg-clip-text text-sm leading-[21px] font-normal
                "
                            >
                              Custom copyright
                            </a>
                          )} */}
                        {/* </div> */}
                      </div>
                    </div>
                  </div>
                );

              if (asset.type.includes("audio"))
                return (
                  <div
                    className="flex flex-col items-center px-2 py-5 gap-1 border border-gray rounded-xl mix-w-[250px]"
                    key={index}
                  >
                    {" "}
                    <div className="w-[40px] h-[40px] flex items-center justify-center">
                      <Image
                        src={VideoIcon}
                        alt="Camera Icon"
                        width={40}
                        height={40}
                      />
                    </div>
                    <p className="text-xl font-bold leading-8 text-center">
                      {asset.title}
                    </p>
                    <div className="flex flex-col gap-2">
                      <p className="text-base text-center leading-6 font-normal text-[#707070]">
                        .mp3 file of the live stream
                      </p>
                      <div className="flex flex-col gap-2">
                        {/* <div className="flex flex-col items-center text-center">
                          {asset?.personal_copyright && (
                            <a
                              href="#"
                              className="text-sm leading-[21px] font-normal text-[#0088D1] underline decoration-2"
                            >
                              Personal Right{" "}
                            </a>
                          )}
                          {asset?.included_right && (
                            <a
                              href="#"
                              className="text-sm leading-[21px] font-normal text-[#0088D1] underline decoration-2"
                            >
                              Included Rights{" "}
                            </a>
                          )}
                          {asset?.custom_copyright && (
                            <a
                              href="#"
                              className="bg-gradient-to-r from-[#F26423] to-[#FEE403] underline decoration-2 decoration-[#EF6C00] underline-offset-2 inline-block text-transparent bg-clip-text text-sm leading-[21px] font-normal
                  "
                            >
                              Custom copyright
                            </a>
                          )}
                        </div> */}
                      </div>
                    </div>
                  </div>
                );
            })}
          </div>
          <div className="flex flex-col gap-2 items-center text-center">
            <div className="flex items-center gap-2">
              <p className="text-[56px] leading-[90px] font-bold text-[#010101]">
                {paymentToken === "ETH" && "ETH"}
              </p>
              <p className="font-semibold text-[30px] sm:text-[32px] leading-10 sm:leading-[42px]">
                {paymentToken === "USDT"
                  ? currentBidPrice / 1e6
                  : ethers.formatEther(currentBidPrice || "0")}
              </p>
              <p className="text-xl font-medium">
                {paymentToken === "USDT" && "USDT"}
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xl leading-8 font-bold text-[#010101]">
                Current Bid
              </p>
              <button
                onClick={onBidNow}
                className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] w-[324px] h-[53px] py-4 px-8 rounded-full text-base font-bold leading-[21px]"
              >
                Bid Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItemDetailCard;
