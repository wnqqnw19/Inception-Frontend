import Image from "next/image";
import CameraIcon from "@/app/assets/camera.svg";

const AuctionItemDetailCard = () => {
  return (
    <div className="w-full flex justify-center items-center mx-auto">
      <div className="flex gap-2 w-[364px] h-[645px] rounded-2xl bg-white p-5">
        <Image src={CameraIcon} alt="Camera Icon" width={81} height={81} />
        <div className="flex gap-4">
          <p className="text-[32px] font-bold leading-[42px] text-center">
            Digital Video Collectable 100/100 Available
          </p>
          <div className="flex gap-2">
            <p className="text-base leading-6 font-normal text-[#707070]">
              A tradeable digital video collectible showing the full video
              captured during thie auction. Personal rights only. Limited
              edition. Transferrable
            </p>
            <div className="flex gap-2">
              <div className="text-center">
                <a
                  href="#"
                  className="text-sm leading-[21px] font-normal text-[#3A006E]"
                >
                  Standard Personal Right{" "}
                </a>
                <a
                  href="#"
                  className="text-sm leading-[21px] font-normal text-[#0088D1]"
                >
                  Full copyright{" "}
                </a>
                <a
                  href="#"
                  className="bg-gradient-to-r from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-sm leading-[21px] font-normal
                "
                >
                  Custom copyright
                </a>
              </div>
              <div className="flex gap-2 text-center">
                <p className="text-[56px] leading-[90px] font-bold text-[#010101]">
                  $50
                </p>
                <div className="flex gap-2">
                  <p className="text-[20px] leading-8 font-bold text-[#010101]">
                    Current Bid
                  </p>
                  <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] w-[324px] h-[53px] py-4 px-8 rounded-full text-base font-bold leading-[21px]">
                    Bid Now
                  </button>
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
