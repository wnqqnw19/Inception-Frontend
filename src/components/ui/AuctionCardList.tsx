import Image, { StaticImageData } from "next/image";

interface AuctionItem {
  currentBid: string;
  description: string;
  imageSrc: StaticImageData;
}

const AuctionCartItem = ({
  imageSrc,
  currentBid,
  description,
}: AuctionItem) => (
  <div className="flex flex-col w-full max-w-[364px] h-[453px] rounded-[15px] bg-[#9F9F9F0D] border border-[#FAFAFA54] box-gradient-border hover:cursor-pointer">
    <Image
      src={imageSrc}
      alt="Auction item"
      width={364}
      height={224}
      className="rounded-t-[15px] w-full h-[224px] object-cover p-px"
    />
    <div className="w-full mx-auto flex justify-center h-1/2 sm:h-full p-6">
      <div className="flex flex-col justify-between gap-4 w-full">
        <div className="flex flex-col gap-3">
          <p className="text-lg leading-6 font-semibold text-[#FAFAFA]">
            Current Bid: {currentBid}
          </p>
          <p className="text-base leading-6 font-normal text-white tracking-wide">
            {description}
          </p>
        </div>
        {/* <div className="bg-gradient-to-r from-[#F26423] to-[#FEE403] p-px rounded-full w-full"> */}
          <button className="btn-gradient-border text-white w-full h-[46px] rounded-full text-sm md:text-base font-semibold">
            Place Bid
          </button>
        {/* </div> */}
      </div>
    </div>
  </div>
);

const AuctionCardList = ({ items }: { items: AuctionItem[] }) => {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
        {items.map((item, index) => (
          <AuctionCartItem
            key={index}
            imageSrc={item.imageSrc}
            currentBid={item.currentBid}
            description={item.description}
          />
        ))}
      </div>
    </div>
  );
};

export default AuctionCardList;
