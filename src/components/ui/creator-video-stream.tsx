import Image from "next/image";
import StreamBackgroundImg from "@/assets/images/bidder/stream-background.png";
import StreamCreatorControl from "../StreamCreatorControl";


type VideoPlayerProps = {
  toggleChat: () => void;
  isChatVisible: boolean;
};

const CreatorVideoStream: React.FC<VideoPlayerProps> = ({
  toggleChat,
  isChatVisible,
}) => {
  return (
    <div className="w-full relative">
      <Image
        src={StreamBackgroundImg}
        alt="Stream Background"
        width={964}
        height={451}
        className="rounded-2xl h-[200px] sm:h-[451px]"
      />
      <StreamCreatorControl toggleChat={toggleChat} isChatVisible={isChatVisible} />
    </div>
  );
};
export default CreatorVideoStream;
