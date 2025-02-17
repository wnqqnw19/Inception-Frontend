import Image from "next/image";
import VideoIcon from "@/assets/images/bidder/mid-video.svg";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";

interface AuctionItemDetailCardProps {
  onClose: () => void;
  onBidNow: () => void;
  // selectedAuctionId: number;
  currentBidPrice: number;
  // endtime: string;
  // totalBids: number;
}

const AuctionItemDetailCard: React.FC<AuctionItemDetailCardProps> = ({
  onClose,
  onBidNow,
  // selectedAuctionId,
  currentBidPrice,
  // endtime,
  // totalBids,
}) => {
  return (
    <div className="w-full h-full flex justify-center items-center">
      <div className="flex flex-col justify-center items-center bg-white rounded-2xl border-[1px] relative">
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

        <div className="flex flex-col items-center gap-2 w-[364px] h-[645px] rounded-2xl bg-white p-5">
          <Image src={VideoIcon} alt="Camera Icon" width={81} height={81} />
          <div className="flex flex-col gap-4">
            <p className="text-[32px] font-bold leading-[42px] text-center">
              Digital Video Collectable 100/100 Available
            </p>
            <div className="flex flex-col gap-2">
              <p className="text-base text-center leading-6 font-normal text-[#707070]">
                A tradable digital video collectible showing the full video
                captured during the auction. Personal rights only. Limited
                edition. Transferable
              </p>
              <div className="flex flex-col gap-2">
                <div className="flex flex-col items-center text-center">
                  <a
                    href="#"
                    className="text-sm leading-[21px] font-normal text-[#3A006E] underline decoration-2"
                  >
                    Standard Personal Right{" "}
                  </a>
                  <a
                    href="#"
                    className="text-sm leading-[21px] font-normal text-[#0088D1] underline decoration-2"
                  >
                    Full copyright{" "}
                  </a>
                  <a
                    href="#"
                    className="bg-gradient-to-r from-[#F26423] to-[#FEE403] underline decoration-2 decoration-[#EF6C00] underline-offset-2 inline-block text-transparent bg-clip-text text-sm leading-[21px] font-normal
                "
                  >
                    Custom copyright
                  </a>
                </div>
                <div className="flex flex-col gap-2 text-center">
                  <p className="text-[56px] leading-[90px] font-bold text-[#010101]">
                    {/* {priceUnit?.toUpperCase() === "USD" ? "$" : ""} */}
                    {currentBidPrice.toString()}
                    {/* {priceUnit.toLowerCase()} */}
                  </p>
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
        </div>
      </div>
    </div>
  );
};

export default AuctionItemDetailCard;
