"use client";

import { useEffect, useState } from "react";
import DropdownSection from "@/components/DropdownSection";

import PreNextBtn from "@/components/PrevNextBtn";
import video_content_category from "@/data/video-content-cetegory";
import ContentModal from "@/components/modal/ContentModal";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { setVideoContent } from "@/redux/slices/auctionSlice";
import { useRouter } from "next/navigation";
import VideoContentCategory from "@/components/ui/video-content-category";

interface VideoContent {
  title: string;
  item: { name: string; hashtag: string; description: string };
}

const ContentCategoryPage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();

  const videoContent = useSelector<RootState>(
    (state) => state.auction.videoContent
  );

  const [isModalVisible, SetModalVisible] = useState(false);
  // const [selectedVideoContent, setSelectedVideoContent] = useState<
  //   VideoContent[]
  // >([]);
  const [selectedVideoContent, setSelectedVideoContent] =
    useState<VideoContent | null>(null);

  const [selectedItemTitle, setSelectedItemTitle] = useState<string | null>("");
  const [selectedItemContent, setSelectedItemContent] = useState<string | null>(
    ""
  );

  useEffect(() => {}, [videoContent, selectedVideoContent]);

  const handleNextClick = () => {
    // SetModalVisible(true);
    dispatch(setVideoContent(selectedVideoContent));
    if (selectedItemContent == "Culinary Arts") {
      router.push("/auction/create/culinary-art");
    }
    if (selectedItemContent == "Sports") {
      router.push("/auction/create/choose-sports");
    }
  };

  const handleModalClose = () => {
    SetModalVisible(false);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  // const handleItemClick = (item: any) => {
  //   let newSelectedVideoContent: VideoContent[] = [];
  //   const isExisting = selectedVideoContent.some(
  //     (vContent) => vContent.title === item.title
  //   );

  //   if (isExisting) {
  //     // Replace the existing item
  //     newSelectedVideoContent = selectedVideoContent.map(
  //       (vContent) =>
  //         vContent.title === item.title
  //           ? { ...vContent, item: item.item } // Replace item if title matches
  //           : vContent // Keep unchanged items
  //     );
  //   } else {
  //     // Add the new item to the array
  //     newSelectedVideoContent = [...selectedVideoContent, item];
  //   }
  //   setSelectedVideoContent(newSelectedVideoContent);
  // };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleItemClick = (item: any) => {
    const selItem = video_content_category.find(
      (iitem) => iitem.title === item.title
    );
    const selItemContent = selItem?.options[item.item].name;
    setSelectedItemContent(selItemContent ?? "");

    console.log("Content Item:", selItem?.options[item.item].name);

    setSelectedVideoContent(item);
    setSelectedItemTitle(item.title);
  };

  return (
    <div className="container pt-9 sm:pt-11 mx-auto">
      {isModalVisible && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[80vh] overflow-y-auto">
            <ContentModal onClose={handleModalClose} />
          </div>
        </div>
      )}
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          {/* <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:{" "}
            <span>
              {selectedVideoContent && <> {selectedVideoContent.item.name} </>}
            </span>
          </p>{" "}
          <div className="flex items-center gap-2">
            <div className="w-[78px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
              Asset #1
            </div>
            <p className="text-[18px] font-normal leading-6">
              2 Auctioned Single/Dual Stream{" "}
              <span className="font-bold text-[#F26423]">Music</span> Video
            </p>
          </div> */}
          <VideoContentCategory
            mtitle="music"
            initialSubtitle={["sports", "dance", "rock"]}
          />
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <div className="flex flex-col w-full sm:w-[610px] lg:w-[808px] mx-auto">
            <p className="text-[21px] sm:text-[32px] leading-[26px] sm:leading-[42px] font-medium sm:font-bold mb-10 text-black text-center">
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
                      onItemClick={(item) => {
                        handleItemClick(item);
                      }}
                    />
                  </div>
                ))}{" "}
              </div>
            </div>

            <p className="text-center text-base leading-[26px] font-normal mt-[15px]">
              Arts, Trademark, and inventing will be categorized later
            </p>

            <div className="flex justify-end w-full">
              <PreNextBtn
                prevRouter="/auction/create/video-type"
                nextRouter="/auction/"
                onNext={handleNextClick}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentCategoryPage;
