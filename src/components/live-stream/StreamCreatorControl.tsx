import Image from "next/image";

type StreamCreatorControlProps = {
  toggleChat: () => void;
  startLive: () => void;
  isChatVisible: boolean;
};

const StreamCreatorControl: React.FC<StreamCreatorControlProps> = ({
  toggleChat,
  startLive,
  isChatVisible,
}) => {
  return (
    <>
      <div className="hidden sm:flex gap-3 mb-6 absolute bottom-0 right-[22px]">
        <div className="flex justify-between items-center gap-4">
          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src="/creator/video-control/mdi-mute.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src="/creator/video-control/bxs-video-off.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src="/creator/video-control/iconoir_microphone-mute-solid.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src="/creator/video-control/send-square.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-11 h-11">
            <Image
              src="/creator/video-control/material-symbols-fullscreen.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-gradient-to-r from-[#F26423] to-[#FEE403] w-11 h-11">
            <Image
              src="/creator/video-control/mdi-message-notification.svg"
              alt="Video off"
              width={24}
              height={24}
            />
          </button>
        </div>
        <button
          className="bg-[#F70000] px-[18px] py-[9px] rounded-[100px] w-[140px]"
          onClick={startLive}
        >
          <span className="text-xl font-bold leading-[26px] text-white">
            Start Live
          </span>
        </button>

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
        <button className="flex justify-center items-center absolute bottom-3 left-2 rounded-full bg-[#FAFAFA] w-7 h-7">
          <Image
            src="/creator/video-control/material-symbols-fullscreen.svg"
            alt="Video off"
            width={14}
            height={14}
          />
        </button>
        <div
          onClick={startLive}
          className="flex items-center absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#F70000] px-[18px] py-[9px] rounded-[100px] w-[93px] h-9"
        >
          <span className="text-[13px] font-bold leading-[18px] text-white">
            Start Live
          </span>
        </div>

        <div className="flex flex-col justify-between items-center gap-2 absolute right-3 bottom-[18px]">
          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src="/creator/video-control/mdi-mute.svg"
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src="/creator/video-control/bxs-video-off.svg"
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src="/creator/video-control/iconoir_microphone-mute-solid.svg"
              alt="Video off"
              width={14}
              height={14}
            />
          </button>

          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src="/creator/video-control/message-notification.svg"
              alt="Message Notification"
              width={14}
              height={14}
            />
          </button>
          <button className="flex justify-center items-center rounded-full bg-[#FAFAFA] w-7 h-7">
            <Image
              src="/creator/video-control/mdi_mute.svg"
              alt="Mdi Icon"
              width={24}
              height={24}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default StreamCreatorControl;
