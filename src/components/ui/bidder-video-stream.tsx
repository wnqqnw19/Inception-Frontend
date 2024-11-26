import Image from "next/image";
import StreamBackgroundImg from "@/assets/images/bidder/stream-background.png";
import StreamBidderControl from "../StreamBidderControl";

const BidderVideoStream = () => {
  return (
    <div className="w-full relative">
      <Image
        src={StreamBackgroundImg}
        alt="Stream Background"
        width={964}
        height={451}
        className="rounded-2xl"
      />
      <StreamBidderControl progress={15} />
    </div>
  );
};
export default BidderVideoStream;
