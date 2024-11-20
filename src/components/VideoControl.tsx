import Image from "next/image";
import BxsVideoOffIcon from "@/app/assets/images/creator/video-control/bxs-video-off.svg";
import MicrophoneMuteSolidIcon from "@/app/assets/images/creator/video-control/iconoir_microphone-mute-solid.svg";
import MatericalSymbolsFullScreenIcon from "@/app/assets/images/creator/video-control/material-symbols-fullscreen.svg";
import MdiMuteIcon from "@/app/assets/images/creator/video-control/mdi-mute.svg";
import SendSquareIcon from "@/app/assets/images/creator/video-control/send-square.svg";
import MessageNotificationIcon from "@/app/assets/images/creator/video-control/mdi-message-notification.svg";

type VideoControlProps = {
  toggleChat: () => void;
  isChatVisible: boolean;
};

const VideoControl: React.FC<VideoControlProps> = ({
  toggleChat,
  isChatVisible,
}) => {
  return (
    <>
      <div className="hidden sm:flex gap-3 mb-6">
        <div className="flex justify-between items-center gap-4">
          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image src={MdiMuteIcon} alt="Video off" width={24} height={24} />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src={BxsVideoOffIcon}
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src={MicrophoneMuteSolidIcon}
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src={SendSquareIcon}
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src={MatericalSymbolsFullScreenIcon}
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-gradient-to-r from-[#F26423] to-[#FEE403] w-11 h-11">
            <Image
              src={MessageNotificationIcon}
              alt="Video off"
              width={24}
              height={24}
            />
          </button>
        </div>
        <div className="bg-[#F70000] px-[18px] py-[9px] rounded-[100px] w-[118px]">
          <span className="text-xl font-bold leading-[26px] text-white">
            End Live
          </span>
        </div>

        {!isChatVisible && (
          <div
            className="flex justify-center cursor-pointer items-center bg-white px-1 py-[11px] rounded-[100px] w-[119px]"
            onClick={toggleChat}
          >
            <span className="text-[18px] font-bold leading-5 text-[#010101]">
              Show Chat
            </span>
          </div>
        )}
      </div>
      {/* small size part */}
      <div className="flex sm:hidden">
        <div className="flex items-center absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#F70000] px-[18px] py-[9px] rounded-[100px] w-[93px] h-9">
          <span className="text-sm font-bold leading-[18px] text-white">
            End Live
          </span>
        </div>

        <div className="flex flex-col justify-between items-center gap-2 absolute right-3 bottom-[18px]">
          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image src={MdiMuteIcon} alt="Video off" width={14} height={14} />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src={BxsVideoOffIcon}
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src={MicrophoneMuteSolidIcon}
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src={SendSquareIcon}
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src={MatericalSymbolsFullScreenIcon}
              alt="Video off"
              width={14}
              height={14}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default VideoControl;
