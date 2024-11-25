"use client";
import PreNextBtn from "@/components/PrevNextBtn";
import LiveStreamingIcon from "@/app/assets/images/creator/live-streaming.svg";
import MultiStreamIcon from "@/app/assets/images/creator/multi-stream.svg";
import CollaborativeVideoIcon from "@/app/assets/images/creator/collaboration-video.svg";
import NoVideoIcon from "@/app/assets/images/creator/no-video.svg";
import NoAudioIcon from "@/app/assets/images/creator/no-audio.svg";
import Image from "next/image";
import { setVideoType } from "@/redux/slices/auctionSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import { useEffect } from "react";

const videoOptions = [
  {
    icon: LiveStreamingIcon,
    label: "Single/Dual Stream Video (1 Webcam and/ or 1 Desktop Capture)",
  },
  {
    icon: MultiStreamIcon,
    label: "Multi-Stream (Coming Soon)",
  },
  {
    icon: CollaborativeVideoIcon,
    label: "Collaboration Video (Conference)",
  },
  {
    icon: NoVideoIcon,
    label: "No Video , just audio",
  },
  {
    icon: NoAudioIcon,
    label: "No audio or video. Just an auction for pre-made assets.",
  },
];

const VideoTypePage = () => {
  const dispatch = useDispatch<AppDispatch>();
  const videoType = useSelector<RootState>((state) => state.auction.videoType);

  useEffect(() => {
    console.log({ videoType });
  }, [videoType]);

  const handleVideoTypeClick = (index: number) => {
    console.log(videoOptions[index].label);
    dispatch(setVideoType(index));
  };

  return (
    <div className="container pt-9 sm:pt-11 mx-auto z-30 relative">
      <div className="max-w-[1140px] mx-auto px-4 lg:px-0">
        <div className="flex flex-col gap-[10px]">
          <p className="text-[18px] leading-[23px] font-normal">
            Your Selections:
          </p>{" "}
          <div className="w-[113px] h-[25px] bg-[#F26423] rounded-[4px] px-[6px] py-[2px] text-white font-medium text-base leading-[21px]">
            Multi-Stream
          </div>
        </div>

        <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
          <p className="text-xl sm:text-[32px] leading-[23px] sm:leading-[42px] font-medium sm:font-bold text-black max-w-[620px] text-center">
            What kind of video do you want to use for your auction (pick one)
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
            {videoOptions.map(({ icon, label }, index) => (
              <div
                key={index}
                className={`cursor-pointer w-[211px] h-[202px] rounded-2xl ${
                  videoType != index ? "box-gradient-border" : ""
                } bg-gradient-to-r from-[#FEE40332] to-[#F2642332] flex justify-center items-center ${
                  videoType == index ? "box-select-gradient-border" : ""
                }`}
                onClick={() => handleVideoTypeClick(index)}
              >
                <div className="relative w-[209px] h-[200px] p-3 rounded-2xl bg-[#fffef3] text-start">
                  <Image
                    src={icon}
                    alt={label}
                    width={45}
                    height={45}
                    className="mx-[6px] my-[6px]"
                  />
                  <a
                    href="#"
                    className="absolute top-[15px] right-[15px] text-base font-normal leading-6 text-[#008A3F]"
                  >
                    #Live
                  </a>
                  <p className="absolute top-[110px] text-base leading-6 font-medium max-w-[177px]">
                    {label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
            <PreNextBtn
              prevRouter="/auction/create"
              nextRouter="/auction/create/content-category"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoTypePage;
