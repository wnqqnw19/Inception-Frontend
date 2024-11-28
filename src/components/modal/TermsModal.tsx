"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButton from "../ui/RadioButton";
import { useState } from "react";

type onCloseProps = {
  onClose: () => void;
};

const TermsModal = ({ onClose }: onCloseProps) => {
  const [selectedOption, setSelectedOption] = useState<
    "Perpetual" | "Years" | null
  >(null);

  const handleRadioSelect = (option: "Perpetual" | "Years") => {
    setSelectedOption(option);
  };
  const handleDoneClick = () => {
    onClose();
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-3 sm:px-6 md:px-16 xl:px-[117px] py-10 bg-white rounded-2xl border-[1px] relative">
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
        <div className="flex flex-col gap-10">
          <div className="flex flex-col items-center justify-center">
            <p className="text-2xl leading-[38px] font-bold">Term</p>
            <p className="text-base leading-[23px] font-normal">Select Any One</p>
          </div>
          <div className="flex flex-col min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-8 gap-8 rounded-2xl">
            <div className="flex flex-col gap-4">
              <p className="text-base leading-[26px] font-normal text-[#00000090]">
                Term
              </p>
              <div className="flex flex-col gap-3">
                <RadioButton
                  label="Perpetual"
                  isSelected={selectedOption === "Perpetual"}
                  onClick={() => handleRadioSelect("Perpetual")}
                />
                <RadioButton
                  label="# Years"
                  isSelected={selectedOption === "Years"}
                  onClick={() => handleRadioSelect("Years")}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-base sm:text-xl leading-6 sm:leading-8 font-normal text-[#000000]">
                Performance requirements
              </p>
              <textarea
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
                placeholder="Text"
              />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-base sm:text-xl leading-6 sm:leading-8 font-normal text-[#000000]">
                Option to renew
              </p>
              <textarea
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
                placeholder="Text"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end mt-12">
          <button
            onClick={handleDoneClick}
            className="w-[89px] h-[39px] bg-gradient-to-r from-[#F26423] to-[#FEE403] text-[#FAFAFA] cursor-pointer rounded-full px-6 py-[9px]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsModal;
