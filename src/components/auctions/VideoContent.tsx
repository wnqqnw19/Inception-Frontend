"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import PreviousNextBtn from "../ui/PreviousNextBtn";
import DropdownSection from "@/components/ui/DropdownSection";
import { setVideoContent } from "@/redux/slices/auctionSlice";
import video_content_category from "@/data/video-content-cetegory";

interface VideoContentSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const VideoContentSection: React.FC<VideoContentSectionProps> = ({
  handleNextBtn,
  handlePrevBtn,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const video_content = useSelector<RootState>(
    (state) => state.auction.videoContent
  ) as string;

  const [selectedItemTitle, setSelectedItemTitle] = useState<string | null>(
    video_content
  );
  const [selectedItemContent, setSelectedItemContent] = useState<string | null>(
    video_content
  );

  const handleItemClick = (item: any) => {
    const selItem = video_content_category.find(
      (iitem) => iitem.title === item.title
    );

    const selItemContent = selItem?.options[item.item].name || null;
    setSelectedItemContent(selItemContent);

    dispatch(setVideoContent(selItemContent));
    setSelectedItemTitle(item.title);
  };

  useEffect(() => {
    setSelectedItemContent(video_content);
  }, [selectedItemContent]);

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    if (selectedItemContent) {
      handleNextBtn();
    }
  };

  return (
    <>
      <div className="flex flex-col w-full sm:w-[610px] lg:w-[808px] mx-auto">
        <p className="text-36 mb-10 text-black text-center">
          Categorize the Video Content
        </p>
        <div className="border-[1px] rounded-2xl px-8 pb-8 border-[#cbd0d7] mb-4">
          <div className="divide-y divide-[#cbd0d7]">
            {video_content_category.map((category, index) => (
              <div key={index}>
                <DropdownSection
                  title={category.title}
                  hashtag=""
                  items={category.options.map((option) => ({
                    name: option.name,
                    hashtag: option.hashtag,
                    description: option.description,
                  }))}
                  initialVisibleItems={6}
                  selectedItemTitle={selectedItemTitle ?? ""}
                  selectedItemContent={selectedItemContent ?? ""}
                  onItemClick={(item) => {
                    handleItemClick(item);
                  }}
                />
              </div>
            ))}{" "}
          </div>
        </div>

        <p className="text-center text-base leading-[26px] font-normal mt-[15px] text-black">
          Arts, Trademark, and inventing will be categorized later
        </p>
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
        disabled={!selectedItemContent}
      />
    </>
  );
};

export default VideoContentSection;
