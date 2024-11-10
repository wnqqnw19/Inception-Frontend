"use client";

import { useState } from "react";
import Image from "next/image";
import FichevronUp from "@/app/assets/fichevronup .svg";
import FichevronDown from "@/app/assets/fichevrondown.svg";
import CheckMark from "@/app/assets/checkmark.svg";

type ContentItems = {
  name: string;
  //   hashtags: string[];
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
  const visibleItems = isExplanded
    ? items
    : items.slice(0, initialVisibleItems);

  const toggleExpand = () => {
    SetIsExpanded(!isExplanded);
  };

  return (
    <div className="container flex flex-col gap-4">
      <div className="flex justify-between">
        <p className="text-base leading-[26px] font-normal">{title}</p>
        {isExplanded ? (
          <Image
            src={FichevronUp}
            alt="Chevron Up"
            className="w-[24px] h-[24px]"
          />
        ) : (
          <Image
            src={FichevronDown}
            alt="Chevron Up"
            className="w-[24px] h-[24px]"
          />
        )}
      </div>

      <div>
        {visibleItems.map((item, index) => (
          <div key={index} className="flex gap-2 items-center">
            {/* <input type="radio" name={title} className="" /> */}
            <Image src={CheckMark} alt="Check Mark" className="w-[24px] h-[24px] cursor-pointer"/>

            <span className="text-[20px] font-normal leading-[32px]">
              {item.name}
            </span>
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
          <button className="" onClick={toggleExpand}>
            {isExplanded ? "Show Less" : "Show More"}
          </button>
        )}
      </div>
    </div>
  );
};

export default DropdownSection;
