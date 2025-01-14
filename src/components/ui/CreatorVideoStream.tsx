import Image from "next/image";
import StreamCreatorControl from "../live-stream/StreamCreatorControl";

type VideoPlayerProps = {
  toggleChat: () => void;
  startLive: () => void;
  isChatVisible: boolean;
};

const CreatorVideoStream: React.FC<VideoPlayerProps> = ({
  toggleChat,
  startLive,
  isChatVisible,
}) => {
  return (
    <div className="w-full relative">
      <Image
        src="/stream-background.png"
        alt="Stream Background"
        width={964}
        height={451}
        className="rounded-2xl h-[200px] sm:h-[451px]"
      />
      <StreamCreatorControl
        toggleChat={toggleChat}
        startLive={startLive}
        isChatVisible={isChatVisible}
      />
    </div>
  );
};
export default CreatorVideoStream;
