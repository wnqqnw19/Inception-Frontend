"use client";

import { useState } from "react";
import RadioButton from "@/components/ui/radio/RadioButton";
import PreviousNextBtn from "../PreviousNextBtn";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import EditableMessage from "../EditableMessage";

const platforms: string[] = [
  "X/Twitter",
  "Tiktok",
  "Instagram",
  "Facebook",
  "Youtube",
  "LinkedIn",
  "SnapChat",
];

interface Account {
  platform: string;
  account: string;
}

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

  const originMessage = `
  Watch me create a new song live on Inception on ${startDate} at ${startTime} #Live, #${videoContent}, ${subContent
    .map((item) => `#${item}`)
    .join(
      ", "
    )} #I will be auctioning [digital video collectibles], [IP rights to the digital video collectibles], and [IP rights to the song]
`;

  const [selectedOption, setSelectedOption] = useState("");
  const [message, setMessage] = useState(originMessage);
  const [formData, setFormData] = useState<Account>({
    platform: "",
    account: "",
  });
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [errors, setErrors] = useState<{ platform?: string; account?: string }>(
    {}
  );

  const handleRadioClick = (option: string) => {
    setSelectedOption(option);
  };

  const validateForm = () => {
    const newErrors: { platform?: string; account?: string } = {};

    if (!formData.platform) newErrors.platform = "Platform is required.";
    if (!formData.account) newErrors.account = "Account name is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleAccountChange = (field: keyof Account, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddAccount = () => {
    if (!validateForm()) return;

    if (formData.platform && formData.account) {
      setAccounts((prev) => [...prev, formData]);
      setFormData({ platform: "", account: "" });
    } else {
      alert("Please fill in both fields before adding.");
    }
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
              {/* <textarea
                name="message"
                id="message"
                value={message}
                className="w-full p-3 border rounded-md border-gray-300 outline-orange-300 h-[150px]"
                onChange={(e) => setMessage(e.target.value)}
              /> */}
              {/* <p className="text-20">
                Watch me create a new song live on Inception on{" "}
                <span className="text-red-600">January 1st 2025</span>at{" "}
                <span className="text-red-600">10:00 AM</span>
                <span className="text-cyan-600">#Live</span>
                <span className="text-cyan-600">#Music</span>
                <span className="text-cyan-600">#Jazz</span>
                <span className="text-cyan-600">#</span>I will be auctioning
                [digital video collectibles], [IP rights to the digital video
                collectibles], and [IP rights to the song]
              </p> */}
              <EditableMessage />
            </div>
          )}

          {/* Add Social Media Accounts */}
          <div className="flex flex-col gap-5">
            <p className="text-20">Social Media Accounts</p>

            <div className="flex flex-col gap-8 items-start">
              <div className="flex flex-col gap-3 ml-5">
                {accounts.map((account, index) => (
                  <div key={index} className="flex gap-5 items-center">
                    <input type="checkbox" className="w-4 h-4" />
                    <label
                      htmlFor={account.platform}
                      className="font-normal text-lg w-[85px]"
                    >
                      {account.platform}
                    </label>
                    <label
                      htmlFor={account.account}
                      className="font-normal text-lg"
                    >
                      {account.account}
                    </label>
                  </div>
                ))}
              </div>
              <div className="flex gap-5">
                <div className="flex flex-col gap-1">
                  <select
                    className="px-3 py-2 border rounded-md border-[#01010133] outline-orange-300 h-[45px]"
                    value={formData.platform}
                    onChange={(e) =>
                      handleAccountChange("platform", e.target.value)
                    }
                  >
                    <option value="">Select Platform</option>
                    {platforms.map((platform) => (
                      <option key={platform} value={platform}>
                        {platform}
                      </option>
                    ))}
                  </select>
                  {errors.platform && (
                    <span className="text-red-500 text-sm">
                      {errors.platform}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <input
                    type="text"
                    placeholder="Enter Your Account Name"
                    className="input-main w-[230px] h-[45px]"
                    value={formData.account}
                    onChange={(e) =>
                      handleAccountChange("account", e.target.value)
                    }
                  />
                  {errors.account && (
                    <span className="text-red-500 text-sm">
                      {errors.account}
                    </span>
                  )}
                </div>
              </div>
              <button
                className="text-blue-600 text-lg"
                onClick={handleAddAccount}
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
