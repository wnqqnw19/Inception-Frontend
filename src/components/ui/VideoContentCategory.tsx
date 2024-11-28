import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { setSubContent } from "@/redux/slices/auctionSlice";

interface VideoContentCategoryProps {
  mtitle: string;
  initialSubtitle: string[];
}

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

  return (
    <div className="flex justify-center">
      <div className="w-full lg:w-[1140px] pt-6 sm:pt-8 px-4 sm:px-[19px] md:px-[77px] lg:px-[46px] xl:px-0">
        <div className="border-[1px] border-[#F2642333] flex items-center px-[15px] py-3 gap-[10px] rounded-[4px] relative z-30 w-fit">
          <p className="text-black font-normal text-base sm:text-[18px] leading-5 sm:leading-[23px]">
            Video Content Category:
          </p>
          {mtitle && (
            <div className="bg-[#F26423] px-[6px] py-[2px] rounded-[4px] text-base leading-[21px] font-medium text-white">
              {mtitle}
            </div>
          )}
          {subtitle.map((item, index) => {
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
