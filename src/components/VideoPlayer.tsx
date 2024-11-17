import VideoControl from "@/components/VideoControl";

type VideoPlayerProps = {
  src: string;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="relative w-full h-[451px] rounded-4">
      <video src={src} controls className="w-full h-full rounded-md">
        {" "}
      </video>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
        <VideoControl />
      </div>
    </div>
  );
};

export default VideoPlayer;
