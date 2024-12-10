"use client";

import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";
import PreviousNextBtn from "../PreviousNextBtn";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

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
  const startDate = useSelector<RootState>((state) => state.auction.startDate);
  const startTime = useSelector<RootState>((state) => state.auction.startTime);
  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const subContent = useSelector<RootState, string[]>(
    (state) => state.auction.subContent
  );

  const originMessage = `Watch me create a new song live on Inception on ${startDate} at ${startTime} #Live, #${videoContent}, #${subContent}`;

  const [selectedOption, setSelectedOption] = useState("");
  const [message, setMessage] = useState(originMessage);

  const [socialAccounts, setSocialAccounts] = useState<
    { platform: string; account: string }[]
  >([]);

  const handleRadioClick = (option: string) => {
    setSelectedOption(option);
  };

  const handleAccountChange = (
    index: number,
    key: "platform" | "account",
    value: string
  ) => {
    console.log("value:", value);

    const updatesAccounts = [...socialAccounts];
    updatesAccounts[index][key] = value;
    setSocialAccounts(updatesAccounts);
  };

  const handleRemoveAccount = (index: number) => {
    const updateAccounts = socialAccounts.filter((_, i) => i !== index);
    setSocialAccounts(updateAccounts);
  };

  const handleAddAccount = () => {
    setSocialAccounts([...socialAccounts, { platform: "", account: "" }]);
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
        <p className="text-32 text-center max-w-[700px]">
          Do you want to post this auction to your social media accounts?
        </p>

        <div className="flex flex-col gap-5 border rounded-xl sm:rounded-2xl px-4 sm:px-12 py-6 sm:py-20 border-[#cbd0d7] mb-4 w-full xl:w-[1140px]">
          <div className="flex flex-col">
            <RadioButton
              label="Yes"
              isSelected={selectedOption === "Yes"}
              onClick={() => handleRadioClick("Yes")}
            />

            <RadioButton
              label="No"
              isSelected={selectedOption === "No"}
              onClick={() => handleRadioClick("No")}
            />
          </div>
          {selectedOption === "Yes" && (
            <div className="flex gap-5 mt-3">
              <label htmlFor="message" className="text-lg font-medium">
                Message:
              </label>{" "}
              <textarea
                name="message"
                id="message"
                value={message}
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[92px]"
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          )}

          {/* Add Social Media Accounts */}
          <div className="flex flex-col gap-5">
            <p className="text-20">Social Media Accounts</p>
            <div className="flex flex-col gap-3 items-start">
              {socialAccounts.map((account, index) => (
                <div key={index} className="flex gap-5">
                  <select
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300"
                    value={account.platform}
                    onChange={(e) =>
                      handleAccountChange(index, "platform", e.target.value)
                    }
                  >
                    <option value="">Select Platform</option>
                    {platforms.map((platform) => (
                      <option key={platform} value={platform}>
                        {platform}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Account Name"
                    className="input-style"
                    value={account.account}
                    onChange={(e) =>
                      handleAccountChange(index, "account", e.target.value)
                    }
                  />
                  <button
                    onClick={() => handleRemoveAccount(index)}
                    className="text-red-500"
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                onClick={handleAddAccount}
                className="text-blue-600 text-lg"
              >
                + Add New Social Media Account
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <p className="text-center text-sm mt-4">
              This message will be posted when the auction setup is complete.
            </p>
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
