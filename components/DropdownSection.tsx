"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/app/assets/fichevronup .svg";
import FichevronDown from "@/app/assets/fichevrondown.svg";
import CheckMark from "@/app/assets/checkmark.svg";
import FichevronRight from "@/app/assets/schevronright.svg";

type ContentItems = {
  name: string;
};

type DropdownSectionProps = {
  title: string;
  items: ContentItems[];
  initialVisibleItems?: number;
};

const DropdownSection: React.FC<DropdownSectionProps> = ({
  title,
  items,
  initialVisibleItems = 3,
}) => {
  const [isExplanded, SetIsExpanded] = useState(false);
  const [isShownChevron, SetIsShownChevron] = useState(true);
  const [isClickedRadioBtn, SetIsClickedRadioBtn] = useState(false);

  const visibleItems = isExplanded
    ? items
    : items.slice(0, initialVisibleItems);

  const toggleExpand = () => {
    SetIsExpanded(!isExplanded);
  };

  const toggleChevropShown = () => {
    SetIsShownChevron(!isShownChevron);
  };

  const toggleRadioBtn = () => {
    SetIsClickedRadioBtn(!isClickedRadioBtn);
  };

  return (
    <div className="container flex flex-col gap-4 border-b-[1px] border-[#cbd0d7] py-9">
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
            <div key={index} className="flex gap-2 items-center">
              <div
                className="flex gap-2 items-center relative"
                onClick={toggleRadioBtn}
              >
                <Image
                  src={CheckMark}
                  alt="Check Mark"
                  className="w-[24px] h-[24px] cursor-pointer "
                />
                {isClickedRadioBtn && (
                  <div className="bg-gray-500 absolute top-2 left-1 w-[16px] h-[16px] rounded-full"></div>
                )}
                <span className="text-[20px] font-normal leading-[32px]">
                  {item.name}
                </span>
              </div>

              {/* <span>
                  {item.hashtags.map((tag, idx) => (
                    <span key={idx}>
                      #{tag} {idx < item.hashtags.length - 1 && ","}
                    </span>
                  ))}
                </span> */}
            </div>
          ))}

          {items.length > initialVisibleItems && (
            <div
              className="flex justify-start text-start cursor-pointer gap-[10px]"
              onClick={toggleExpand}
            >
              {/* {isExplanded ? "Show Less" : "Show More"} */}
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
