import Image from "next/image";
import VideoIcon from "@/app/assets/mid-video.svg";
import ModalCancelIcon from "@/app/assets/modal-cancel.svg";
import DocumentIcon from "@/app/assets/document.svg";

interface CustomBidProps {
  onClose: () => void;
}

const CustomBid: React.FC<CustomBidProps> = ({ onClose }) => {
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

        <div className="flex flex-col items-start gap-[17px] max-w-[729px] h-full md:h-[447px] px-6 py-9 rounded-2xl bg-white p-5">
          <div className="flex flex-col gap-4 text-start">
            <p className="text-[32px] font-bold leading-[42px] text-center">
              Place your bid
            </p>

            <div className="flex flex-col gap-[10px]">
              <p className="text-base leading-6 font-semibold text-[#010101]">
                $27.51 + $22.49 shipping{" "}
              </p>
              <div className="flex flex-col gap-1">
                <p className="text-base leading-6 font-normal text-[#707070]">
                  apporox. US $50
                </p>
                <p className="text-base leading-6 font-normal text-[#707070]">
                  4 bids . 9h 38 left
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-start">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1 text-center">
                  <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[195px] h-[53px] rounded-full">
                    <button className="bg-white text-black px-2 sm:px-8 py-1 sm:py-[10px] text-base leading-[21px] font-bold rounded-[66px] w-[193px] h-[51px]">
                      Bid Video 144p
                    </button>
                  </div>
                  <p className="text-sm leading-[21px] font-semibold text-[#707070]">
                    approx.US $27.51
                  </p>
                </div>

                <div className="flex flex-col gap-1 text-center">
                  <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[195px] h-[53px] rounded-full">
                    <button className="bg-white text-black px-2 sm:px-8 py-1 sm:py-[10px] text-base leading-[21px] font-bold rounded-[66px] w-[193px] h-[51px]">
                      Bid Video 144p
                    </button>
                  </div>
                  <p className="text-sm leading-[21px] font-semibold text-[#707070]">
                    approx.US $27.51
                  </p>
                </div>

                <div className="flex flex-col gap-1 text-center">
                  <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[195px] h-[53px] rounded-full">
                    <button className="bg-white text-black px-2 sm:px-8 py-1 sm:py-[10px] text-base leading-[21px] font-bold rounded-[66px] w-[193px] h-[51px]">
                      Bid Video 144p
                    </button>
                  </div>
                  <p className="text-sm leading-[21px] font-semibold text-[#707070]">
                    approx.US $27.51
                  </p>
                </div>
              </div>
              <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full w-[54px] h-[54px]">
                <Image
                  src={DocumentIcon}
                  alt="Document Icon"
                  width={36}
                  height={36}
                />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <p className="text-xl leading-8 font-bold text-[#010101]">
                Your max Bid
              </p>
              <div className="flex flex-col md:flex-row justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-full h-[55px] rounded-full p-px">
                    <input
                      type="text"
                      className="w-full md:w-[453px] h-full rounded-[66px] px-8 py-4"
                    />
                  </div>
                  <p className="text-base leading-6 font-normal text-[#707070]">
                    Enter $50 or more.
                  </p>
                </div>
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] w-[216px] h-[53px] py-4 px-8 rounded-full text-base font-bold leading-[21px]">
                  Review bid
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomBid;
