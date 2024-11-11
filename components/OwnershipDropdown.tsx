"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/app/assets/fichevronup .svg";
import FichevronDown from "@/app/assets/fichevrondown.svg";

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
            className="w-[24px] h-[24px] cursor-pointer"
            onClick={toggleChevropShown}
          />
        ) : (
          <Image
            src={FichevronDown}
            alt="Chevron Up"
            className="w-[24px] h-[24px] cursor-pointer"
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
                  <div className="w-[24px] h-[24px] border-2 border-gray-500 rounded-full flex items-center justify-center">
                    {selectedOption === item.name && (
                      <div className="w-[16px] h-[16px] bg-gray-500 rounded-full"></div>
                    )}
                  </div>
                  <span className="text-[20px] font-normal leading-[32px]">
                    {item.name}
                  </span>
                </div>
                {selectedOption === "Exclusive" &&
                  item.name === "Exclusive" && (
                    <input
                      type="text"
                      placeholder="Except for:"
                      className="p-2 mt-2 w-[497px] h-[92px] border-[1px] border-[#00000033] rounded-[4px]"
                    />
                  )}

                {selectedOption === "Non-transferable" &&
                  item.name === "Non-transferable" && (
                    <input
                      type="text"
                      placeholder="Except for:"
                      className="p-2 mt-2 w-[497px] h-[92px] border-[1px] border-[#00000033] rounded-[4px]"
                    />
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
