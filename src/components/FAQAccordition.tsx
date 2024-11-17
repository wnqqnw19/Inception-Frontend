"use client";

import { useState } from "react";
import Image from "next/image";
import ArrowUpIcon from "@/app/assets/images/landing/homepage/arrow-up.svg";
import ArrowDownIcon from "@/app/assets/images/landing/homepage/arrow-down.svg";

interface FAQItem {
  question: string;
  answer: string;
}

const FAQAccordition = ({ items }: { items: FAQItem[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex flex-col w-full lg:w-[879px] gap-4 divide-y divide-[#010101] px-4 sm:px-6 lg:px-0">
      {items.map((item, index) => (
        <div
          key={index}
          onClick={() => toggleAccordion(index)}
          className="py-4"
        >
          <div className="flex justify-between items-center">
            <p className="text-base sm:text-lg md:text-xl font-semibold text-[#010101]">
              Q{index + 1}. {item.question}
            </p>
            <span>
              {openIndex === index ? (
                <Image
                  src={ArrowUpIcon}
                  alt="Arrow Up"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              ) : (
                <Image
                  src={ArrowDownIcon}
                  alt="Arrow Down"
                  width={24}
                  height={24}
                  className="w-6 h-6"
                />
              )}
            </span>
          </div>
          {openIndex === index && (
            <div className="text-sm sm:text-base leading-6 font-normal text-[#010101] mt-2">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQAccordition;
