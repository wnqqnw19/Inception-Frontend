"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/assets/images/creator/fichevronup .svg";
import FichevronDown from "@/assets/images/creator/fichevrondown.svg";
import FichevronRight from "@/assets/images/creator/schevronright.svg";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";

type ContentItems = {
  name: string;
  hashtag: string;
  description: string;
};

type DropdownSectionProps = {
  title: string;
  hashtag: string;
  items: ContentItems[];
  selectedItemTitle: any;
  initialVisibleItems?: number;
  onItemClick: (item: { title: string; item: number }) => void;
};

const DropdownSection: React.FC<DropdownSectionProps> = ({
  title,
  items,
  hashtag,
  selectedItemTitle,
  initialVisibleItems = 3,
  onItemClick,
}) => {
  console.log(selectedItemTitle)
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

  const handleRadioSelect = (index: number, title: string) => {
    SetSelectedRadioIndex(index);
    const payload = {
      title: title,
      item: index,
    };
    onItemClick(payload);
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
              onClick={() => handleRadioSelect(index, title)}
            >
              <div className="flex gap-2 items-center relative">
                {selectedRadioIndex === index && selectedItemTitle == title? (
                  <Image
                    src={CheckMarkIcon}
                    alt="Check Mark Icon"
                    width={24}
                    height={24}
                    className="min-w-6"
                  />
                ) : (
                  <div className="min-w-6 h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                )}
                <span className="text-base md:text-xl font-normal leading-[24px] md:leading-[32px]">
                  {item.name}
                </span>
                <a
                  href="#"
                  className="text-[#F26423] text-base md:text-xl leading-6 md:leading-8 font-medium"
                >
                  {item.hashtag}
                </a>
                <span className="text-base md:text-xl font-normal leading-[24px] md:leading-[32px]">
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
                className="w-6 h-6"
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
