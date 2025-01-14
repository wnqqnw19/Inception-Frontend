import Image from "next/image";
import StreamBidderControl from "../live-stream/StreamBidderControl";

const BidderVideoStream = () => {
  const showStream = () => {};
  return (
    <div className="w-full relative">
      <Image
        src="/stream-background.png"
        alt="Stream Background"
        width={964}
        height={451}
        className="rounded-2xl"
      />
      <StreamBidderControl progress={15} onShowStream={showStream} />
    </div>
  );
};
export default BidderVideoStream;
