import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { setSubContent } from "@/redux/slices/auctionSlice";
import Image from "next/image";
import MusicIcon from "@/assets/images/creator/content/content_music.svg";
import InventionIcon from "@/assets/images/creator/content/content-invention.svg";
import WritingIcon from "@/assets/images/creator/content/content-writing.svg";

import VisualArtIcon from "@/assets/images/creator/content/content-visual-art.svg";
import PerformanceArtIcon from "@/assets/images/creator/content/content-performance.svg";
import SportsIcon from "@/assets/images/creator/content/content-sports.svg";
import CulinaryIcon from "@/assets/images/creator/content/content-culinary-art.svg";
import PaintingIcon from "@/assets/images/creator/content/content-painting.svg";

interface VideoContentCategoryProps {
  mtitle: string;
  initialSubtitle: string[];
}

const categories = [
  { key: "Music", icon: MusicIcon, label: "Music", hasIcon: true },
  {
    key: "Performance Arts",
    icon: PerformanceArtIcon,
    label: "Performance Arts",
  },
  { key: "Writing", icon: WritingIcon, label: "Writing", hasIcon: true },
  {
    key: "Visual Arts",
    icon: VisualArtIcon,
    label: "Visual Arts",
    hasIcon: true,
  },
  { key: "Inventing", icon: InventionIcon, label: "Inventing", hasIcon: true },
  { key: "Sports", icon: SportsIcon, label: "Sports", hasIcon: true },
  {
    key: "Culinary",
    icon: CulinaryIcon,
    label: "Culinary Arts",
    hasIcon: true,
  },
  { key: "Art", icon: "", label: "Art", hasIcon: false },
  { key: "Dance", icon: "", label: "Dance", hasIcon: false },
  { key: "Trademarkable", icon: "", label: "Trademarkable", hasIcon: false },
  { key: "Unknown", icon: "", label: "Unknown", hasIcon: false },
  { key: "Fill-In", icon: "", label: "Fill-In", hasIcon: false },
  { key: "Live", icon: "", label: "Live", hasIcon: false },
  { key: "Pre-created", icon: "", label: "Pre-created", hasIcon: false },
];

const VideoContentCategory = ({
  mtitle,
  initialSubtitle,
}: VideoContentCategoryProps) => {
  const [subtitle, setSubTitle] = useState<string[]>([]);
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    setSubTitle(initialSubtitle);
  }, [initialSubtitle]);

  const handleCancelSelection = (itemToCancel: string) => {
    const filteredList = subtitle.filter(
      (item: string) => item !== itemToCancel
    );
    dispatch(setSubContent(filteredList));
  };

  const category = categories.find((cat) => mtitle.includes(cat.key));

  return (
    <div className="flex justify-center">
      <div className="w-full lg:w-[1140px] pt-6 sm:pt-8">
        <div className="flex-wrap border-[1px] border-[#F2642333] flex items-center px-[15px] py-3 gap-[10px] rounded-[4px] relative z-30 w-fit">
          <p className="text-black font-normal text-base sm:text-[18px] leading-5 sm:leading-[23px]">
            Video Content Category:
          </p>
          {category && (
            <div className="flex bg-[#F26423] gap-1 px-[6px] py-[2px] rounded-[4px] text-base leading-[21px] font-medium text-white">
              {category.hasIcon !== false && (
                <Image
                  src={category.icon}
                  alt={category.label}
                  width={16}
                  height={16}
                />
              )}
              {category.label}
            </div>
          )}

          {subtitle.map((item, index) => {
            // Check if the item includes "Painting" and render it with the icon
            if (item.includes("Painting")) {
              return (
                <div
                  key={index}
                  className="flex bg-[#F26423] gap-1 px-[6px] py-[2px] rounded-[4px] text-base leading-[21px] font-medium text-white"
                >
                  {" "}
                  <Image
                    src={PaintingIcon}
                    alt="Painting"
                    width={16}
                    height={16}
                  />
                  <p className="text-white text-base leading-[21px] font-medium">
                    {item}
                  </p>
                </div>
              );
            }

            // Default rendering for other items
            return (
              <div
                key={index}
                className="flex items-center bg-[#F2642333] px-3 py-[2px] rounded-[26px] gap-[10px]"
              >
                <p className="text-[#F26423] text-base leading-[21px] font-medium">
                  {item}
                </p>
                <button
                  onClick={() => handleCancelSelection(item)}
                  className="flex justify-center items-center text-[#F26423] p-[2px] rounded-full hover:bg-[#F26423] hover:text-white w-[14px] h-[14px]"
                >
                  x
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default VideoContentCategory;
