"use client";
import Image from "next/image";
import { useState } from "react";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import SingleSelectRadioButton from "../ui/radio/SingleSelectRadioButton";
import { useDispatch, useSelector } from "react-redux";
import { updateTermsModalData } from "@/redux/slices/auctionSlice";

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
  selectedTxt: (text: string) => void;
};
const termOptions = ["Perpetual", "# Years"];

const TermsModal = ({
  onClose,
  assetId,
  labelIndex,
  selectedTxt,
}: onCloseProps) => {
  const dispatch = useDispatch();
  const termsModalData = useSelector((state: any) => state.auction.termsData);

  const [selectedTerm, setSelectedTerm] = useState<string>(
    termsModalData.selectedTerm
  );
  const [performanceRequirements, setPerformanceRequirements] =
    useState<string>(termsModalData.performanceRequirements);

  const [optionToRenew, setOptionToRenew] = useState<string>(
    termsModalData.optionToRenew
  );

  const handleSelectedTerm = (option: string) => {
    setSelectedTerm(option);
  };

  const handleDoneClick = () => {
    selectedTxt(selectedTerm);

    dispatch(
      updateTermsModalData({
        assetId,
        labelIndex,
        newText: selectedTerm,
        TermsData: {
          selectedTerm,
          performanceRequirements,
          optionToRenew,
        },
      })
    );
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
            <p className="text-base leading-[23px] font-normal">
              Select Any One
            </p>
          </div>
          <div className="flex flex-col min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-8 gap-8 rounded-2xl">
            <div className="flex flex-col gap-4">
              <p className="text-base leading-[26px] font-normal text-[#00000090]">
                Term
              </p>
              <div className="flex flex-col gap-3">
                <SingleSelectRadioButton
                  options={termOptions}
                  selectedOption={selectedTerm}
                  onChange={handleSelectedTerm}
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
                value={performanceRequirements}
                onChange={(e) => setPerformanceRequirements(e.target.value)}
              />
            </div>

            <div className="flex flex-col gap-1">
              <p className="text-base sm:text-xl leading-6 sm:leading-8 font-normal text-[#000000]">
                Option to renew
              </p>
              <textarea
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
                placeholder="Text"
                value={optionToRenew}
                onChange={(e) => setOptionToRenew(e.target.value)}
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
