type VideoPlayerProps = {
  src: string;
};

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <div className="relative w-full h-full">
      <video src={src} controls className="w-full h-auto rounded-md">
        {" "}
      </video>
    </div>
  );
};

export default VideoPlayer;
