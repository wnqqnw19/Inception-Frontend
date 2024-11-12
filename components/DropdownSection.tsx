"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/app/assets/fichevronup .svg";
import FichevronDown from "@/app/assets/fichevrondown.svg";
import FichevronRight from "@/app/assets/schevronright.svg";
import CheckMarkIcon from "@/app/assets/check-mark.svg";

type ContentItems = {
  name: string;
  hashtag: string;
  description: string;
};

type DropdownSectionProps = {
  title: string;
  hashtag: string;
  items: ContentItems[];
  initialVisibleItems?: number;
};

const DropdownSection: React.FC<DropdownSectionProps> = ({
  title,
  items,
  hashtag,
  initialVisibleItems = 3,
}) => {
  const [isExplanded, SetIsExpanded] = useState(false);
  const [isShownChevron, SetIsShownChevron] = useState(true);
  const [selectedRadioIndex, SetSelectedRadioIndex] = useState<number | null>(
    null
  );

  const visibleItems = isExplanded
    ? items
    : items.slice(0, initialVisibleItems);

  const toggleExpand = () => {
    SetIsExpanded(!isExplanded);
  };

  const toggleChevropShown = () => {
    SetIsShownChevron(!isShownChevron);
  };

  const handleRadioSelect = (index: number) => {
    SetSelectedRadioIndex(index);
  };

  return (
    <div className="container flex flex-col gap-4  py-9">
      <div className="flex justify-between">
        <p className="text-base leading-[26px] font-normal">
          {title}{" "}
          {hashtag && (
            <a
              href="#"
              className="text-[#F26423] text-base font-normal leading-[26px]"
            >
              {hashtag}
            </a>
          )}
        </p>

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
              onClick={() => handleRadioSelect(index)}
            >
              <div className="flex gap-2 items-center relative">
                {selectedRadioIndex === index ? (
                  <Image
                    src={CheckMarkIcon}
                    alt="Check Mark Icon"
                    width={24}
                    height={24}
                  />
                ) : (
                  <div className="w-[24px] h-[24px] border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                )}
                <span className="text-[20px] font-normal leading-[32px]">
                  {item.name}
                </span>
                <a
                  href="#"
                  className="text-[#F26423] text-[20px] leading-8 font-medium"
                >
                  {item.hashtag}
                </a>
                <span className="text-[20px] font-normal leading-[32px]">
                  {item.description}
                </span>
              </div>
            </div>
          ))}

          {items.length > initialVisibleItems && (
            <div
              className="flex justify-start text-start cursor-pointer gap-[10px]"
              onClick={toggleExpand}
            >
              <Image
                src={FichevronRight}
                alt="Fichevron Right Icon"
                className="w-[24px] h-[24px]"
              />
              {isExplanded ? (
                <p className="bg-gradient-to-r from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-base leading-[26px] font-medium">
                  Show Less
                </p>
              ) : (
                <p className="bg-gradient-to-r from-[#F26423] to-[#FEE403] inline-block text-transparent bg-clip-text text-base leading-[26px] font-medium">
                  Show More
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default DropdownSection;
