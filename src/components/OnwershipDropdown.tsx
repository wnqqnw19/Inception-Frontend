"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/app/assets/images/creator/fichevronup .svg";
import FichevronDown from "@/app/assets/images/creator/fichevrondown.svg";
import CheckMarkIcon from "@/app/assets/images/creator/check-mark.svg";

type ContentItems = {
  name: string;
};

type OwnershipDropdownProps = {
  title: string;
  items: ContentItems[];
  onSelect: (selected: string) => void;
};

const OwnershipDropdown: React.FC<OwnershipDropdownProps> = ({
  title,
  items,
  onSelect,
}) => {
  const [isShownChevron, SetIsShownChevron] = useState(true);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const visibleItems = items;

  const toggleChevropShown = () => {
    SetIsShownChevron(!isShownChevron);
  };

  const handleSelect = (item: string) => {
    setSelectedOption(item);

    console.log(selectedOption);

    if (onSelect) {
      onSelect(item);
    }
  };

  return (
    <div className="container flex flex-col gap-4 py-9">
      <div className="flex justify-between">
        <p className="text-base leading-[26px] font-normal">{title}</p>

        {isShownChevron ? (
          <Image
            src={FichevronUp}
            alt="Chevron Up"
            className="w-6 h-6 cursor-pointer"
            onClick={toggleChevropShown}
          />
        ) : (
          <Image
            src={FichevronDown}
            alt="Chevron Up"
            className="w-6 h-6 cursor-pointer"
            onClick={toggleChevropShown}
          />
        )}
      </div>

      {isShownChevron && (
        <div className="flex flex-col gap-3 justify-start">
          {visibleItems.map((item, index) => (
            <div
              key={index}
              className="flex gap-2 items-center"
              onClick={() => handleSelect(item.name)}
            >
              <div className="flex flex-col">
                <div className="flex items-center gap-2 relative">
                  {/* <div className="w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center">
                    {selectedOption === item.name && (
                      <Image src={CheckMarkIcon} alt="Check Mark Icon" width={24} height={24}/>
                    )}
                  </div> */}
                  {selectedOption === item.name ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={24}
                      height={24}
                    />
                  ) : (
                    <div className="w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                  )}
                  <span className="text-[18px] sm:text-xl font-normal leading-[23px] sm:leading-[32px]">
                    {item.name}
                  </span>
                </div>

                {selectedOption === "Exclusive" &&
                  item.name === "Exclusive" && (
                    <div className="relative mt-2 sm:ml-[31px] w-[300px] sm:w-[497px]">
                      <input
                        type="text"
                        placeholder=" "
                        className="w-full h-[92px] p-2 pt-6 border-[1px] border-[#00000033] rounded-[4px] focus:outline-none"
                      />
                      <label className="absolute left-3 top-2 text-gray-500 text-sm pointer-events-none">
                        Except for:
                      </label>
                    </div>
                  )}
                {selectedOption === "Non-transferable" &&
                  item.name === "Non-transferable" && (
                    <div className="relative mt-2 sm:ml-[31px] w-[300px] sm:w-[497px]">
                      <input
                        type="text"
                        placeholder=" "
                        className="w-full h-[92px] p-2 pt-6 border-[1px] border-[#00000033] rounded-[4px] focus:outline-none"
                      />
                      <label className="absolute left-3 top-2 text-gray-500 text-sm pointer-events-none">
                        Except for:
                      </label>
                    </div>
                  )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OwnershipDropdown;
