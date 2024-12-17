import Image from "next/image";
import Video from "@/assets/images/bidder/video.svg";
import Pin from "@/assets/images/bidder/pin.svg";

interface BidItemProps {
  onBidClick: () => void;
  price: number;
}

const BidItem: React.FC<BidItemProps> = ({ onBidClick, price }) => {
  return (
    <div className="w-[281px] h-[141px] relative bg-white rounded-2xl">
      <div className="flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center">
        <Image src={Pin} alt="Pin" width={16} height={16} />
      </div>
      <div className="flex flex-col gap-[21px] py-[19px] px-4">
        <div className="flex gap-3">
          <Image src={Video} alt="Video Image" width={32} height={32} />
          <div>
            <p className="text-base font-semibold leading-[21px]">
              Inception Video
            </p>
            <a
              href="#"
              className="text-xs font-normal leading-[18px] text-[#2700C1] underline decoration-2"
            >
              Standard Personal Right
            </a>
          </div>
        </div>
        <div className="flex items-center gap-[18px]">
          <p className="font-semibold text-[32px] leading-[42px]">${price}</p>
          <button
            onClick={onBidClick}
            className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] px-8 py-[10px] rounded-[100px]"
          >
            Bid Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default BidItem;
