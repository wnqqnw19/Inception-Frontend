import Image from "next/image";

type ProgressBarProps = {
  progress: number;
  onShowStream: () => void;
};

const StreamBidderControl = ({ progress, onShowStream }: ProgressBarProps) => {
  return (
    <div className="w-full absolute -bottom-[10px]">
      <div className="w-full px-4 sm:px-[5px]">
        <div className="relative h-1 sm:h-2 mx-auto bg-[#A3A3A3] rounded-full overflow-hidden">
          <div
            className="absolute h-[6px] sm:h-[10px] bg-gradient-to-r from-[#F26423] to-[#FEE403] rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="py-1 sm:py-4">
        <div className="w-full px-4 flex justify-between">
          <div className="flex gap-2 sm:gap-5">
            <div className="flex gap-2 sm:gap-5">
              <Image
                src="/bidder/stream-control/previous.svg"
                alt="Previous"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src="/bidder/stream-control/pause.svg"
                alt="Pause"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
                onClick={onShowStream}
              />
              <Image
                src="/bidder/stream-control/next.svg"
                alt="Next"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
            </div>
            <div className="flex gap-3">
              <Image
                src="/bidder/stream-control/volume.svg"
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
          <div className="flex sm:gap-5">
            <div className="flex gap-2 sm:gap-5">
              <Image
                src="/bidder/stream-control/closed-caption.svg"
                alt="Caption Close"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src="/bidder/stream-control/setting.svg"
                alt="Setting"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src="/bidder/stream-control/miniplayer.svg"
                alt="Min Screen"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src="/bidder/stream-control/fullscreen-outline.svg"
                alt="Full Screen Outline"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
              <Image
                src="/bidder/stream-control/fullscreen.svg"
                alt="Full Screen"
                width={32}
                height={32}
                className="cursor-pointer w-4 sm:w-8"
              />
            </div>
            <div
              className="flex justify-center items-center w-[119px] h-[44px] bg-white rounded-xl text-black text-center text-base font-bold leading-[21px] cursor-pointer
            "
            >
              Show Chat
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamBidderControl;
