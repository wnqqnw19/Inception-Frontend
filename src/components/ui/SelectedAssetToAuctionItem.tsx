import Image from "next/image";

interface SelectedAssetToAuctionItemProps {
  assetNumber: string;
}
const SelectedAssetToAuctionItem: React.FC<SelectedAssetToAuctionItemProps> = ({
  assetNumber,
}) => {
  return (
    <div className="flex border border-[#F2642380] rounded-2xl w-full sm:w-[429px] h-fit p-4">
      <div className="flex flex-col gap-[10px] w-full">
        <div className="flex flex-col justify-between w-full gap-[10px]">
          <div className="flex justify-between">
            <span className="asset-text-box">
              <p>Asset</p>
              <p>#{assetNumber}</p>
            </span>
            <Image
              src="/creator/asset-close.svg"
              alt="Asset Close"
              width={16}
              height={16}
            />
          </div>
          <div className="flex flex-col text-16">
            <p>172 Fixed Fee </p> <p>Single/Dual Stream Video </p>{" "}
            <p>Digital Video Collectibles </p>{" "}
            <p>Non-exclusive, transferrable</p>{" "}
            <p> Personal License, Creator Royalties – Guaranteed </p>{" "}
            <p> Royalties 5% to creator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectedAssetToAuctionItem;
