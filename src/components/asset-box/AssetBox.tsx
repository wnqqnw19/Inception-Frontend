import { useEffect, useState } from "react";
import Image from "next/image";
import { removeAsset } from "@/redux/slices/auctionSlice";
import { useDispatch } from "react-redux";
import ExclusiveOption from "./ExclusiveOption";
import TermSelection from "./TermSelection";
import CreatorRoyaltieOption from "./CreatorRoyaltieOption";
import LicenseOption from "./LicenseOption";
import CopyrightOption from "./CopyrightOption";
import DescribeAsset from "./DescribeAsset";
import IncludedRightModal from "../modal/IncludedRightModal";
import IncludedRightOption from "./IncludedRight";

type Label = {
  text: string | number;
  isBorder: boolean;
  text_color: string;
};

type Asset = {
  number: number;
  title: string;
  description?: string;
  hashtag: boolean;
  labels: Label[];
};

type UpdatedRoyalty = {
  assetId: number;
  labelIndex: number;
  royalty: string;
}

type AssetBoxProps = {
  assets: Asset[];
  updatedRoyalties: (updatedRoyalty: UpdatedRoyalty) => void;
};

const AssetBox = ({ assets, updatedRoyalties }: AssetBoxProps) => {
  const dispatch = useDispatch();

  const [isVisible, setIsVisible] = useState<boolean[]>([]);

  useEffect(() => {
    setIsVisible(new Array(assets.length).fill(true));
  }, [assets]);

  const handleRemoveAsset = (index: number, assetId: number) => {
    setIsVisible((prevState) => {
      const newState = [...prevState];
      newState[index] = false;
      return newState;
    });

    dispatch(removeAsset(assetId));
  };

  return (
    <div className="flex flex-col">
      {assets.map(
        (asset, aindex) =>
          isVisible[aindex] && (
            <div key={aindex}>
              <div className="relative flex flex-col w-full lg:w-[809px] my-1 rounded-2xl border border-[#F2642350] bg-[#F2642315] px-4 py-4 md:py-[17px] gap-2 md:gap-[10px]">
                <Image
                  src="/creator/asset-close.svg"
                  alt="Asset Close"
                  width={16}
                  height={16}
                  onClick={() => handleRemoveAsset(aindex, asset.number)}
                  className="absolute top-2 right-2 cursor-pointer"
                />
                <div className="flex items-center gap-3">
                  <div className="flex justify-center items-center w-fit px-1 h-[24px] md:h-[25px] bg-[#F26423] rounded-[4px] text-white text-center text-sm md:text-base leading-5 md:leading-[21px]">
                    Assets: {asset.title}
                  </div>
                  <p className="text-base leading-[26px] font-normal text-black">
                    {asset?.description}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {asset.labels
                    .filter((label) => label.text_color === "#e9182a")
                    .map((label) => {
                      return (
                        <div key={label.text}>
                          <DescribeAsset
                            assetId={asset.number}
                            text={label.text}
                          />
                        </div>
                      );
                    })}

                  {asset.labels
                    .filter(
                      (label) =>
                        label.text_color === "#1375BD" &&
                        label.text.toString().includes("Exclusive")
                    )
                    .map((label) => {
                      return (
                        <div key={label.text}>
                          <ExclusiveOption
                            assetId={asset.number}
                            assetitle={asset.title}
                            text={label.text}
                          />
                        </div>
                      );
                    })}

                  {asset.labels
                    .filter((label) => label.text_color === "#000000")
                    .map((label, idx) => {
                      return (
                        <span key={idx} className="text-16">
                          {label.text}
                        </span>
                      );
                    })}

                  {asset.labels
                    .map((label, idx) => ({ ...label, originalIndex: idx }))
                    .filter(
                      (label) =>
                        label.text_color === "#7030A0" &&
                        label.text.toString().includes("Included Rights")
                    )
                    .map((label) => (
                      <div key={label.text}>
                        <IncludedRightOption
                          assetId={asset.number}
                          text={label.text}
                          labelIndex={label.originalIndex}
                        />
                      </div>
                    ))}

                  {asset.labels
                    .map((label, idx) => ({ ...label, originalIndex: idx }))
                    .filter(
                      (label) =>
                        label.text_color === "#7030A0" &&
                        label.text.toString().includes("Perpetual")
                    )
                    .map((label) => (
                      <div key={label.text}>
                        <TermSelection
                          assetId={asset.number}
                          text={label.text}
                          labelIndex={label.originalIndex}
                        />
                      </div>
                    ))}

                  {asset.labels
                    .map((label, idx) => ({ ...label, originalIndex: idx }))
                    .filter(
                      (label) =>
                        label.text_color === "#1375BD" &&
                        label.text.toString().includes("License Back")
                    )
                    .map((label) => (
                      <div key={label.text}>
                        <LicenseOption
                          assetId={asset.number}
                          text={label.text}
                          labelIndex={label.originalIndex}
                        />
                      </div>
                    ))}

                  {asset.labels
                    .map((label, idx) => ({ ...label, originalIndex: idx })) // Add original index
                    .filter(
                      (label) =>
                        label.text_color === "#1375BD" &&
                        label.text.toString().includes("Copyright")
                    )
                    .map((label) => (
                      <div key={label.text}>
                        <CopyrightOption
                          assetId={asset.number}
                          text={label.text}
                          labelIndex={label.originalIndex}
                        />
                      </div>
                    ))}

                  {asset.labels
                    .map((label, idx) => ({ ...label, originalIndex: idx }))
                    .filter(
                      (label) =>
                        label.text_color === "#7030A0" &&
                        label.text.toString().includes("Royalties")
                    )
                    .map((label) => (
                      <div key={label.text}>
                        <CreatorRoyaltieOption
                          assetId={asset.number}
                          text={label.text}
                          labelIndex={label.originalIndex}
                          updatedRoyalties={updatedRoyalties}
                        />
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )
      )}
    </div>
  );
};

export default AssetBox;
