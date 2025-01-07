import Image from "next/image";
import { useState } from "react";

interface Label {
  text: string;
  isBorder: boolean;
  text_color: string;
}
interface SelectedAssetToAuctionItemProps {
  assetNumber: string;
  title: string;
  labels: Label[];
  onClose?: () => void;
}
const SelectedAssetToAuctionItem: React.FC<SelectedAssetToAuctionItemProps> = ({
  assetNumber,
  title,
  labels,
  onClose,
}) => {
  return (
    <div className="flex border border-[#F2642380] rounded-2xl w-full sm:w-[429px] h-fit p-4">
      <div className="flex flex-col gap-[10px] w-full">
        <div className="flex flex-col justify-between w-full gap-[10px]">
          <div className="flex justify-between gap-1">
            <span className="flex justify-center items-start bg-[#F26423] px-[6px] py-[2px] gap-1 rounded-[4px] w-fit h-fit text-white text-base leading-[21px] font-medium;">
              <p>Asset:</p>
              <p> {title}</p>
            </span>
            {/* <Image
              src="/creator/asset-close.svg"
              alt="Asset Close"
              width={16}
              height={16}
              onClick={onClose}
              className="cursor-pointer"
            /> */}
          </div>
          <div className="flex flex-col text-16">
            {/* <p>{title}</p> */}
            <div className="flex flex-wrap gap-1">
              {labels.map((label, index) => (
                <span
                  key={index}
                  // style={{
                  //   color: label.text_color,
                  // }}
                  className="px-2"
                >
                  {label.text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SelectedAssetToAuctionItem;
