import { useState } from "react";

interface VideoContentCategoryProps {
  mtitle: string;
  initialSubtitle: string[];
}

const VideoContentCategory = ({
  mtitle,
  initialSubtitle,
}: VideoContentCategoryProps) => {
  const [subtitle, setSubTitle] = useState(initialSubtitle);

  const handleCancelSelection = (itemToCancel: string) => {
    console.log("cancel selection:", itemToCancel);

    setSubTitle((prev) => prev.filter((item) => item !== itemToCancel));
  };

  return (
    <div className="border-[1px] border-[#F2642333] flex items-center px-[15px] py-3 gap-[10px] rounded-[4px] relative z-40 w-fit">
      <p className="text-black font-normal text-[18px] leading-[23px]">
        Video Content Category:
      </p>
      <div className="bg-[#F26423] px-[6px] py-[2px] rounded-[4px] text-base leading-[21px] font-medium text-white">
        {mtitle}
      </div>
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
  );
};

export default VideoContentCategory;
