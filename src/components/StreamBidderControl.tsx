import Image from "next/image";
import PrevIcon from "@/assets/images/bidder/stream-control/previous.svg";
import NextIcon from "@/assets/images/bidder/stream-control/next.svg";
import PauseIcon from "@/assets/images/bidder/stream-control/pause.svg";
import VolumeIcon from "@/assets/images/bidder/stream-control/volume.svg";
import CaptionClosedIcon from "@/assets/images/bidder/stream-control/closed-caption.svg";
import SettingIcon from "@/assets/images/bidder/stream-control/setting.svg";
import MinPlayerIcon from "@/assets/images/bidder/stream-control/miniplayer-.svg";
import OutlineIcon from "@/assets/images/bidder/stream-control/fullscreen-outline.svg";
import FullScreenIcon from "@/assets/images/bidder/stream-control/fullscreen.svg";

type ProgressBarProps = {
  progress: number;
};

const StreamBidderControl = ({ progress }: ProgressBarProps) => {
  return (
    <div className="w-full absolute bottom-0">
      <div className="w-full px-4 sm:px-[5px]">
        <div className="relative h-1 sm:h-2 mx-auto bg-[#A3A3A3] rounded-full overflow-hidden">
          <div
            className="absolute h-[6px] sm:h-[10px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="py-1 sm:py-4">
        <div className="max-w-[932px] px-4 flex justify-between">
          <div className="flex gap-2 sm:gap-5">
            <div className="flex gap-2 sm:gap-5">
              <Image
                src={PrevIcon}
                alt="Previous"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src={PauseIcon}
                alt="Pause"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src={NextIcon}
                alt="Next"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
            </div>
            <div className="flex gap-3">
              <Image
                src={VolumeIcon}
                alt="Volume"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <div className="flex gap-2 items-center">
                <span className="w-[6px] h-[6px] rounded-full bg-[#F70000]"></span>
                <p className="text-xs leading-[15px] font-normal text-[#F70000]">
                  Live
                </p>
              </div>
            </div>
          </div>
          <div className="flex gap-2 sm:gap-5">
            <Image
              src={CaptionClosedIcon}
              alt="Caption Close"
              width={32}
              height={32}
              className="cursor-pointer w-4 sm:w-8"
            />
            <Image
              src={SettingIcon}
              alt="Setting"
              width={32}
              height={32}
              className="cursor-pointer w-4 sm:w-8"
            />
            <Image
              src={MinPlayerIcon}
              alt="Min Screen"
              width={32}
              height={32}
              className="cursor-pointer w-4 sm:w-8"
            />
            <Image
              src={OutlineIcon}
              alt="Full Screen Outline"
              width={32}
              height={32}
              className="cursor-pointer w-4 sm:w-8"
            />
            <Image
              src={FullScreenIcon}
              alt="Full Screen"
              width={32}
              height={32}
              className="cursor-pointer w-4 sm:w-8"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamBidderControl;
