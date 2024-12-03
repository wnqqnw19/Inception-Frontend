import React, { useState } from "react";
import Image from "next/image";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";
import ChevronUp from "@/assets/images/creator/tabler-chevron-up.svg";
import ChevronDown from "@/assets/images/creator/tabler-chevron-down.svg";

interface AssetGroupRadioButtonProps {
  optionsCount: number;
  className?: string;
  onClick?: (selectedOption: number) => void;
}

const AssetGroupRadioButton: React.FC<AssetGroupRadioButtonProps> = ({
  optionsCount,
  className,
  onClick,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const handleOptionClick = (option: number) => {
    setSelectedOption(option);
    setIsOpen(false);
    onClick && onClick(option); // Callback when an option is selected
  };

  const options = Array.from({ length: optionsCount }, (_, index) => index + 1);

  return (
    <div className={`relative w-[103px] h-fit  ${className || ""}`}>
      {/* Selected option */}
      <div
        className="flex items-center gap-2 cursor-pointer w-[87px] bg-[#010101] text-white px-4 py-2 rounded-[4px] h-[32px] justify-between"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && setIsOpen(!isOpen)}
      >
        <span>{selectedOption || "Select"}</span>
        <span className="transform transition-transform">
          {isOpen ? (
            <Image src={ChevronUp} alt="Chevron Up" width={16} height={16} />
          ) : (
            <Image
              src={ChevronDown}
              alt="Chevron Down"
              width={16}
              height={16}
              className=""
            />
          )}
        </span>
      </div>

      {/* Dropdown options */}
      {isOpen && (
        <div className="absolute top-full mt-2 bg-[#FFFDFC] border border-[#F2642380] rounded-[4px] shadow-md w-full z-10 divide-y-2">
          {options.map((option, index) => (
            <div
              key={index}
              className={`flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-gray-100 ${
                option === selectedOption
                  ? "font-bold text-black"
                  : "text-gray-700"
              }`}
              onClick={() => handleOptionClick(option)}
              role="radio"
              aria-checked={option === selectedOption}
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && handleOptionClick(option)}
            >
              {option === selectedOption ? (
                <Image
                  src={CheckMarkIcon}
                  alt="Check Mark Icon"
                  width={16}
                  height={16}
                  className="min-w-4"
                />
              ) : (
                <div className="min-w-4 h-4 border-2 border-gray-300 rounded-full flex items-center justify-center"></div>
              )}
              <span>{option}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AssetGroupRadioButton;
