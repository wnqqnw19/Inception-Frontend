import Image from "next/image";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import DocumentIcon from "@/assets/images/bidder/document.svg";

interface CustomBidModalProps {
  onClose: () => void;
  currentBidPrice: string;
}

// Reusable Bid Option Component
const BidOption = ({ label, price }: { label: string; price: string }) => (
  <div className="flex flex-col gap-1 text-center ">
    <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-full h-[53px] p-px rounded-full">
      <button className="bg-white hover:bg-gradient-to-r hover:from-[#F26423] hover:to-[#FEE403] hover:text-white text-black px-8 py-2 text-base font-bold rounded-full w-[250px] sm:w-[193px] h-full">
        {label}
      </button>
    </div>
    <p className="text-sm font-semibold text-[#707070]">{price}</p>
  </div>
);

// Main Component
const CustomBidModal = ({ onClose, currentBidPrice }: CustomBidModalProps) => {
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

        <div className="flex flex-col items-start gap-6 min-w-[370px] max-w-[729px] h-full md:h-[447px] p-6">
          <h2 className="text-2xl font-bold text-center">Place your bid</h2>

          <div className="flex flex-col gap-2 text-start">
            <p className="text-base font-semibold text-[#010101]">
              ${currentBidPrice} + $22.49 shipping
            </p>
            <p className="text-base text-[#707070]">approx. US $50</p>
            <p className="text-base text-[#707070]">4 bids · 9h 38m left</p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-start gap-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                <BidOption label="Bid Video 144p" price="approx. US $27.51" />
                <BidOption label="Bid Video 240p" price="approx. US $27.51" />
                <BidOption label="Bid Video 360p" price="approx. US $27.51" />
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
              <p className="text-xl font-bold text-[#010101]">Your max Bid</p>
              <div className="flex flex-col md:flex-row justify-between gap-3">
                <div className="flex flex-col gap-1 w-full md:w-[453px]">
                  <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full p-px h-[55px]">
                    <input
                      type="text"
                      placeholder="Enter your bid"
                      className="w-full h-full rounded-full px-8 py-4 bg-white outline-none"
                    />
                  </div>
                  <p className="text-base text-[#707070]">Enter $50 or more.</p>
                </div>
                <button className="bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[216px] h-[53px] py-4 px-8 rounded-full text-base font-bold">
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

export default CustomBidModal;
