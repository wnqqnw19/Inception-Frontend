import VideoControl from "@/components/live-stream/StreamCreatorControl";


type VideoPlayerProps = {
  src: string;
  toggleChat: () => void;
  isChatVisible: boolean;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  toggleChat,
  isChatVisible,
}) => {
  return (
    <div className="relative w-[343px] sm:w-full h-[200px] sm:h-[451px] rounded-4">
      <video src={src} controls className="w-full h-full rounded-md">
        {" "}
       
      </video>
      <div className="w-full sm:w-auto absolute bottom-0 left-1/2 -translate-x-1/2">
        <VideoControl toggleChat={toggleChat} isChatVisible={isChatVisible} />
      </div>
    </div>
  );
};

export default VideoPlayer;
