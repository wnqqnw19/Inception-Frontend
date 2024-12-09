"use client";

import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";
import PreviousNextBtn from "../PreviousNextBtn";

const platforms: string[] = [
  "X/Twitter",
  "Tiktok",
  "Instagram",
  "Facebook",
  "Youtube",
  "LinkedIn",
  "SnapChat",
];

interface SocialMediaSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const SocialMediaSection: React.FC<SocialMediaSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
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

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    handleNextBtn();
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-6 md:gap-10">
        <p className="text-page-title text-center mb-4 md:mb-6">
          Social Mediza
        </p>

        <div className="flex flex-col gap-5 border rounded-xl sm:rounded-2xl px-4 sm:px-12 py-6 sm:py-20 border-[#cbd0d7] mb-4 w-full xl:w-[1140px]">
          <div className="flex flex-col">
            <RadioButton
              label="Yes"
              isSelected={selectedOption === "Yes"}
              onClick={() => handleRadioClick("Yes")}
            />
            {selectedOption === "Yes" && (
              <div className="flex gap-5 mt-3">
                <span className="text-lg font-medium">Message:</span>{" "}
                <span
                  className="text-lg font-normal
            "
                >
                  Watch me create a new song live on Inception on [Date] at
                  [Time]..
                  <span className="text-cyan-400">
                    {" "}
                    #Live, #Music, #Rock, #
                  </span>
                  I will be auctioning [digital video collectibles], [IP rights
                  to the digital video collectibles], and [IP rights to the
                  song]
                </span>
              </div>
            )}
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
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};

export default SocialMediaSection;
