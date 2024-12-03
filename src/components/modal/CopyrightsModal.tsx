"use client";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButtonWithTextarea from "../ui/radio/RadioButtonWithTextarea";
import { useState } from "react";

type onCloseProps = {
  onClose: () => void;
  assetId: number;
  labelIndex: number;
};

const copyrightOptions = [
  {
    label:
      "To reproduce the audio or video of the copyrighted work (make a copy of it)",
    placeholder: "Except for:",
  },
  {
    label: "To prepare derivative works based on the copyrighted work",
    placeholder: "Except for:",
  },
  {
    label:
      "To profit from the distribution of physical audio or video copies of the copyrighted work",
    placeholder: "Except for:",
  },
  {
    label:
      "To publicly perform the copyrighted work (applies to literary, musical, dramatic, choreographic, pantomimes, motion pictures, and other audiovisual works)",
    placeholder: "Except for:",
  },
  {
    label:
      "To publicly display the copyrighted work (applies to literary, musical, dramatic, and choreographic works, pantomimes, and pictorial, graphic, or sculptural works, including the individual images of a motion picture or other audiovisual works)",
    placeholder: "Except for:",
  },
  {
    label: "To publicly perform a sound recording of the copyrighted work",
    placeholder: "Except for:",
  },
];

const CopyrightsModal = ({ onClose, assetId, labelIndex }: onCloseProps) => {
  const [selectionOption, setSelectionOption] = useState<number | null>(null);

  const handleSelection = (index: number) => {
    setSelectionOption(index);
  };
  const handleDoneClick = () => {
    onClose();
  };

  return (
    <div className="w-full flex justify-center items-center">
      <div className="w-fit px-3 sm:px-6 md:px-16 xl:px-[117px] py-3 sm:py-16 bg-white rounded-2xl border-[1px] relative">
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
            <p className="text-2xl leading-[38px] font-bold">
              Copyright rights
            </p>
          </div>
          <div className="flex flex-col min-w-[300px] w-full lg:w-[809px] border-[#01010133] border-[1px] justify-between p-4 sm:p-8 gap-8 rounded-2xl">
            {copyrightOptions.map((option, index) => (
              <RadioButtonWithTextarea
                key={index}
                label={option.label}
                placeholder={option.placeholder}
                isSelected={selectionOption === index}
                onSelect={() => handleSelection(index)}
              />
            ))}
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

export default CopyrightsModal;
