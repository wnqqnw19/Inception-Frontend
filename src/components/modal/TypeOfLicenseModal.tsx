"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import { useEffect, useState } from "react";
import SingleSelectRadioButton from "../ui/radio/SingleSelectRadioButton";
import { useDispatch, useSelector } from "react-redux";
import { updateTypeOfLicense } from "@/redux/slices/auctionSlice";

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
};

const license = [
  "Personal Use License (mp3, mp4, jpeg)",
  "Custom Copyright rights",
  "Monetizable JPEG -- NFT 2.0(Bored Apes)",
  "Won't Be Evil",
];

const TypeOfLicenseModal = ({ onClose, assetId, labelIndex }: onCloseProps) => {
  const dispatch = useDispatch();
  const typeoflicense = useSelector(
    (state: any) => state.auction.typeOfLicense
  );

  const [selectedLicense, setSelectedLicense] = useState<string>(
    typeoflicense[assetId]?.type || ""
  );

  const handleDoneClick = () => {
    onClose(); 
  };

  useEffect(() => {
    if (selectedLicense) {
      console.log("Selected Type of License:", selectedLicense);
      dispatch(
        updateTypeOfLicense({
          assetId,
          labelIndex,
          newText: selectedLicense,
          typeOfLicense: { type: selectedLicense },
        })
      );
    }
  }, [selectedLicense, dispatch, assetId, labelIndex]);

  const handleLicensesChange = (option: string) => {
    setSelectedLicense(option);
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-2 md:px-10 py-10 bg-white rounded-2xl border-[1px] relative">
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
          <div className="flex justify-center">
            <p className="text-2xl leading-[38px] font-bold">Type of License</p>
          </div>
          <div className="flex flex-col lg:flex-row min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-8 gap-8 rounded-2xl">
            <SingleSelectRadioButton
              options={license}
              selectedOption={selectedLicense}
              onChange={handleLicensesChange}
            />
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

export default TypeOfLicenseModal;
