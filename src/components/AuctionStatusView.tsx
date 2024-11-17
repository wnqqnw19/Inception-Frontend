import Image from "next/image";
import VideoIcon from "@/app/assets/images/creator/video.svg";
// import Mp3Icon from '@/app/assets/images/creator/mp3.svg'
import PinIcon from "@/app/assets/images/creator/pin.svg";

const AuctionStatusView = () => {
  return (
    <>
      <div className="hidden sm:flex flex-col w-[434px] relative bg-white rounded-2xl px-4 py-5 gap-[18px]">
        <div className="flex w-[28px] h-[28px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center">
          <Image src={PinIcon} alt="Pin" width={16} height={16} />
        </div>
        <div className="flex flex-row justify-between gap-[21px]">
          <div className="flex gap-3">
            <Image src={VideoIcon} alt="Video Image" width={32} height={32} />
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
          <p className="font-semibold text-[32px] leading-[42px]">$40.24</p>
        </div>
        <div className="flex justify-between gap-2">
          <div className="flex flex-col justify-center items-center">
            <span className="text-[22px] leading-[33px] font-semibold text-[#51D623]">
              $50
            </span>
            <span className="text-xs leading-[13px] font-semibold text-[#51D623]">
              Highest Bid
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-[22px] leading-[33px] font-semibold text-[#707070]">
              100
            </span>
            <span className="text-xs leading-[13px] font-semibold text-[#707070]">
              No. of Biddings
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-[22px] leading-[33px] font-semibold text-[#707070]">
              90
            </span>
            <span className="text-xs leading-[13px] font-semibold text-[#707070]">
              Available Bid
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-[22px] leading-[33px] font-semibold text-[#F70000]">
              $0.5
            </span>
            <span className="text-xs leading-[13px] font-semibold text-[#F70000]">
              Lowest Bid
            </span>
          </div>
        </div>
      </div>

      <div className="flex sm:hidden flex-col w-[290px] relative bg-white rounded-2xl px-4 py-5 gap-[18px]">
        <div className="flex w-[19px] h-[19px] rounded-[500px] bg-gradient-to-r from-[#F2642310] to-[#FEE40310] absolute -top-2 right-0 justify-center items-center">
          <Image src={PinIcon} alt="Pin" width={11} height={11} />
        </div>
        <div className="flex flex-row justify-between">
          <div className="flex gap-[15px]">
            <Image src={VideoIcon} alt="Video Image" width={20} height={13} />
            <div className="flex flex-col gap-[1px]">
              <p className="text-xs font-semibold leading-4">
                Inception Video
              </p>
              <a
                href="#"
                className="text-[8px] font-normal leading-3 text-[#2700C1] underline decoration-2"
              >
                Standard Personal Right
              </a>
            </div>
          </div>
          <p className="font-semibold text-[21px] leading-[26px]">$40.24</p>
        </div>
        <div className="flex justify-between gap-2">
          <div className="flex flex-col justify-center items-center">
            <span className="text-base leading-6 font-semibold text-[#51D623]">
              $50
            </span>
            <span className="text-[8px] leading-[9px] font-semibold text-[#51D623]">
              Highest Bid
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-base leading-6 font-semibold text-[#707070]">
              100
            </span>
            <span className="text-[8px] leading-[9px] font-semibold text-[#707070]">
              No. of Biddings
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-base leading-6 font-semibold text-[#707070]">
              90
            </span>
            <span className="text-[8px] leading-[9px] font-semibold text-[#707070]">
              Available Bid
            </span>
          </div>

          <div className="flex flex-col justify-center items-center">
            <span className="text-base leading-6 font-semibold text-[#F70000]">
              $0.5
            </span>
            <span className="text-[8px] leading-[9px] font-semibold text-[#F70000]">
              Lowest Bid
            </span>
          </div>
        </div>
      </div> 
    </>
  );
};

export default AuctionStatusView;
