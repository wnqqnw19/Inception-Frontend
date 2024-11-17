import Image from "next/image";
import BxsVideoOffIcon from "@/app/assets/images/creator/video-control/bxs-video-off.svg";
import MicrophoneMuteSolidIcon from "@/app/assets/images/creator/video-control/iconoir_microphone-mute-solid.svg";
import MatericalSymbolsFullScreenIcon from "@/app/assets/images/creator/video-control/material-symbols-fullscreen.svg";
import MdiMuteIcon from "@/app/assets/images/creator/video-control/mdi-mute.svg";
import SendSquareIcon from "@/app/assets/images/creator/video-control/send-square.svg";
import MessageNotificationIcon from "@/app/assets/images/creator/video-control/mdi-message-notification.svg";


const VideoControl = () => {
  return (
    <div className="flex gap-3 mb-6">
      <div className="flex justify-between items-center gap-4">
        <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
          <Image src={MdiMuteIcon} alt="Video off" width={24} height={24} />
        </button>

        <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
          <Image src={BxsVideoOffIcon} alt="Video off" width={24} height={24} />
        </button>

        <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
          <Image src={MicrophoneMuteSolidIcon} alt="Video off" width={24} height={24} />
        </button>

        <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
          <Image src={SendSquareIcon} alt="Video off" width={24} height={24} />
        </button>

        <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
          <Image src={MatericalSymbolsFullScreenIcon} alt="Video off" width={24} height={24} />
        </button>

        <button className="flex justify-center items-center rounded-full bg-gradient-to-r from-[#F26423] to-[#FEE403] w-11 h-11">
          <Image src={MessageNotificationIcon} alt="Video off" width={24} height={24} />
        </button>
      </div>
      <div className="bg-[#F70000] px-[18px] py-[9px] rounded-[100px] w-[118px]">
        <span className="text-xl font-bold leading-[26px] text-white">End Live</span>
      </div>
    </div>
  );
};

export default VideoControl;
