"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/creator/modal-cancel.svg";
import RadioButton from "@/components/ui/radio/RadioButton";

const platforms: string[] = [
  "X/Twitter",
  "Tiktok",
  "Instagram",
  "Facebook",
  "Youtube",
  "LinkedIn",
  "SnapChat",
];

type onCloseProps = {
  onClose: () => void;
};

const SocialMediaModal = ({ onClose }: onCloseProps) => {
  const [selectedOption, setSelectedOption] = useState("");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);

  const handleRadioClick = (option: string) => {
    setSelectedOption(option);
  };

  const handleCheckboxChange = (platform: string) => {
    setSelectedPlatforms((prevSelected) =>
      prevSelected.includes(platform)
        ? prevSelected.filter((item) => item !== platform)
        : [...prevSelected, platform]
    );
  };

  useEffect(() => {
    console.log(selectedPlatforms);
  }, [selectedPlatforms]);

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
        <div className="flex justify-center">
          <p className="text-2xl leading-[38px] font-bold py-10 mx-auto">
            Social Media
          </p>
        </div>
        {/* Main Section */}
        <div className="flex flex-col gap-8 items-start w-fit lg:w-[809px] p-8 rounded-2xl border-[1px] border-[#00000033]">
          <div className="flex flex-col">
            <RadioButton
              label="Yes"
              isSelected={selectedOption === "Yes"}
              onClick={() => handleRadioClick("Yes")}
            />

            <div className="flex gap-5 mt-3">
              <span className="text-lg font-medium">Message:</span>{" "}
              <span
                className="text-lg font-normal
            "
              >
                Watch me create a new song live on Inception on [Date] at
                [Time]..
                <span className="text-cyan-400"> #Live, #Music, #Rock, #</span>I
                will be auctioning [digital video collectibles], [IP rights to
                the digital video collectibles], and [IP rights to the song]
              </span>
            </div>

            <RadioButton
              label="No"
              isSelected={selectedOption === "No"}
              onClick={() => handleRadioClick("No")}
            />
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-20">Social Media Accounts</p>
            <div className="flex flex-col gap-3 ml-5">
              {platforms.map((platform) => (
                <div className="flex items-center gap-3" key={platform}>
                  <input
                    type="checkbox"
                    className="w-4 h-4"
                    id={platform.toLowerCase()}
                    checked={selectedPlatforms.includes(platform)}
                    onChange={() => handleCheckboxChange(platform)}
                  />
                  <label htmlFor={platform.toLowerCase()} className="text-16">
                    {platform}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-20">Link to Waiting for Auction</p>
          </div>
        </div>

        {/* Next Button */}
        <div className="flex justify-center sm:justify-end mt-12">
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

export default SocialMediaModal;
