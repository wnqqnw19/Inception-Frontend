type VideoPlayerProps = {
  src: string;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="relative w-[771px] h-[451px] rounded-[16px]">
      <video src={src} controls className="w-full h-full rounded-md">
        {" "}
      </video>
    </div>
  );
};

export default VideoPlayer;
