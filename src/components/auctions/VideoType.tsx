"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { setVideoType } from "@/redux/slices/auctionSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import NoVideoIcon from "@/assets/images/creator/no-video.svg";
import NoAudioIcon from "@/assets/images/creator/no-audio.svg";
import MultiStreamIcon from "@/assets/images/creator/multi-stream.svg";
import LiveStreamingIcon from "@/assets/images/creator/live-streaming.svg";
import CollaborativeVideoIcon from "@/assets/images/creator/collaboration-video.svg";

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

const VideoTypeSection = () => {
  const dispatch = useDispatch<AppDispatch>();
  const videoType = useSelector<RootState>((state) => state.auction.videoType);

  const [initVideoType, setInitVideoType] = useState(videoType);

  useEffect(() => {
    console.log({ videoType });
    setInitVideoType(videoType);
  }, [videoType]);

  const handleVideoTypeClick = (index: number) => {
    dispatch(setVideoType(index));
  };

  return (
    <div className="flex flex-col justify-center items-center mt-[35px] sm:mt-[50px] gap-10">
      <p className="text-32 text-black max-w-[400px] sm:max-w-[620px] text-center">
        What kind of video do you want to use for your auction (pick one)
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-6">
        {videoOptions.map(({ icon, label }, index) => (
          <div
            key={index}
            className={`cursor-pointer w-[211px] h-[202px] rounded-2xl ${
              initVideoType != index ? "box-gradient-border" : ""
            } bg-gradient-to-r from-[#FEE40332] to-[#F2642332] flex justify-center items-center ${
              initVideoType == index ? "box-select-gradient-border" : ""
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
              <p className="absolute top-[110px] text-16 max-w-[177px] text-[#010101]">
                {label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoTypeSection;
