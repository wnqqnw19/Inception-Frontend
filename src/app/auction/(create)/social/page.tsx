"use client";

import { useEffect, useState } from "react";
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

const socialPage = () => {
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

  return (
    <div className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[810px] mx-auto mt-[160px] mb-[100px] relative z-40">
      <p className="text-36 mb-6 md:mb-10 text-black text-center">
        Social Media
      </p>
      <div className="flex flex-col gap-5 border rounded-xl sm:rounded-2xl px-4 sm:px-12 py-6 sm:py-20 border-[#cbd0d7] mb-4">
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
                <span className="text-cyan-400"> #Live, #Music, #Rock, #</span>I
                will be auctioning [digital video collectibles], [IP rights to
                the digital video collectibles], and [IP rights to the song]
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
  );
};

export default socialPage;
