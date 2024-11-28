import Image from "next/image";
import PlusIcon from "@/assets/images/creator/plus.svg";
import RadioButton from "./radio/RadioButton";
import { useState } from "react";

const SetBiddingPreference = () => {
  const [isSelectedAuctionRadio, setIsSelectedAuctionRadio] = useState(false);
  const [isSelectedFeeRadio, setIsSelectedFeeRadio] = useState(false);

  const handleClickAuctionRadio = () => {
    setIsSelectedAuctionRadio(!isSelectedAuctionRadio);
  };

  const handleClickFixRadio = () => {
    setIsSelectedFeeRadio(!isSelectedFeeRadio);
  };

  return (
    <div className="flex flex-col w-full lg:w-[679px] h-fit border border-[#01010133] rounded-2xl p-8 gap-8">
      <div className="flex flex-col gap-[14px]">
        <RadioButton
          label="Auction"
          isSelected={isSelectedAuctionRadio}
          onClick={handleClickAuctionRadio}
        />
        {isSelectedAuctionRadio && (
          <div className="flex">
            <div className="w-9"></div>
            <div className="flex flex-col gap-[10x]">
              <div className="flex justify-between">
                <li className="text-16">Starting Bid:</li>
                <div className="flex gap-1">
                  <input
                    type="number"
                    className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                    min="0"
                    step="0.001"
                  />
                  <p className="text-16">ETH</p>
                </div>
              </div>
              <div className=" flex gap-[13px]">
                <li className="text-16">Minimum Winning Bid: </li>
                <div className="flex gap-1">
                  <input
                    type="number"
                    className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                    min="0"
                    step="0.001"
                  />
                  <p className="text-16">ETH</p>
                </div>
              </div>

              <li className="text-16">Can be 0</li>
            </div>
          </div>
        )}
        <RadioButton
          label="Fixed Fee"
          isSelected={isSelectedFeeRadio}
          onClick={handleClickFixRadio}
        />
        {isSelectedFeeRadio && (
          <div className="flex">
            <div className="w-9"></div>
            <div className="flex flex-col gap-[10x]">
              <div className="flex gap-3">
                <li className="text-16">Set fee:</li>
                <div className="flex gap-1">
                  <input
                    type="number"
                    className="w-[112px] h-[29px] border rounded-md border-[#01010133] outline-orange-300 indent-3"
                    min="0"
                    step="0.001"
                  />
                  <p className="text-16">ETH</p>
                </div>
              </div>
              <li className="text-16">Can be 0</li>
            </div>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-[6px]">
        {/* Wallet #1 */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center w-full">
          <div className="flex flex-col md:flex-row gap-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span className="text-16 w-[84px] md:w-[72px]">Wallet #1</span>
              <input
                type="text"
                className="input-wallet"
                placeholder="0x8eB05D7C779A4dB7d72943577FEd7a83D3E56Df9"
              />
            </div>
            <div className="flex md:justify-between items-center gap-2">
              <span className="text-16">Percentage</span>
              <input
                type="number"
                className="input-percentage"
                min="0"
                max="100"
                step="1"
              />
              <span className="text-16">%</span>
            </div>
          </div>
        </div>
        {/* Wallet #2 */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center w-full">
          <div className="flex flex-col md:flex-row gap-1">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
              <span className="text-16 w-[84px] md:w-[72px]">Wallet #2</span>
              <input
                type="text"
                className="input-wallet"
                placeholder="0x8eB05D7C779A4dB7d72943577FEd7a83D3E56Df9"
              />
            </div>
            <div className="flex md:justify-between items-center gap-2">
              <span className="text-16">Percentage</span>
              <input
                type="number"
                className="input-percentage"
                min="0"
                max="100"
                step="1"
              />
              <span className="text-16">%</span>
            </div>
          </div>
        </div>
      </div>
      <div>
        <button className="w-[140px] h-[40px] rounded-[4px] border border-[#010101] flex justify-center items-center gap-2">
          <Image src={PlusIcon} alt="Plus Icon" width={20} height={20} />
          <span className="text-18">Add Asset</span>
        </button>
      </div>
    </div>
  );
};

export default SetBiddingPreference;
