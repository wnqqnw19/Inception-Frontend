import { useEffect, useState } from "react";
import AssetField from "./AssetField";
import RoyaltiesModal from "../modal/RoyaltiesModal";
import TermsModal from "../modal/TermsModal";
import TypeOfLicenseModal from "../modal/TypeOfLicenseModal";
import Image from "next/image";
import { removeAsset } from "@/redux/slices/auctionSlice";
import { useDispatch } from "react-redux";
import CopyrightsModal from "../modal/CopyrightsModal";
import ExclusiveOption from "./ExclusiveOption";
import TermSelection from "./TermSelection";
import CreatorRoyaltieOption from "./CreatorRoyaltieOption";
import LicenseOption from "./LicenseOption";
import CopyrightOption from "./CopyrightOption";

type Label = {
  text: string | number;
  isBorder: boolean;
  text_color: string;
};

type Asset = {
  number: number;
  title: string;
  hashtag: boolean;
  labels: Label[];
};

type Props = {
  assets: Asset[];
};

const AssetBox: React.FC<Props> = ({ assets }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPerpetualModalOpen, setIsPerpetualModalOpen] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState<number>(0);
  const [isTypeOfLicenseModalOpen, setIsTypeOfLicenselModalOpen] =
    useState(false);
  const [isCopyrightModalOpen, setIsCopyrightModalOpen] = useState(false);

  const dispatch = useDispatch();

  const [labelIdx, setLabelIdx] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean[]>([]);

  const handleShowModal = (assetId: number, idx: number) => {
    setSelectedAssetId(assetId);
    setLabelIdx(idx);
    setIsModalOpen(true);
  };

  const handleShowPerpetualModal = (assetId: number, idx: number) => {
    setSelectedAssetId(assetId);
    setLabelIdx(idx);
    setIsPerpetualModalOpen(true);
  };

  const handleShowTypeOfLicenseModal = (assetId: number, idx: number) => {
    setSelectedAssetId(assetId);
    setLabelIdx(idx);
    setIsTypeOfLicenselModalOpen(true);
  };

  const handleShowCopyright = (assetId: number, idx: number) => {
    setSelectedAssetId(assetId);
    setLabelIdx(idx);
    setIsCopyrightModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setIsPerpetualModalOpen(false);
    setIsTypeOfLicenselModalOpen(false);
    setIsCopyrightModalOpen(false);
  };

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
                <div className="flex justify-center items-center w-fit px-1 h-[24px] md:h-[25px] bg-[#F26423] rounded-[4px] text-white text-center text-sm md:text-base leading-5 md:leading-[21px]">
                  Assets #{asset.number}
                </div>
                <p className="text-base leading-[26px] font-normal text-black">
                  {asset.title}
                </p>
                <div className="flex flex-wrap items-center gap-2">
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
                    .map((label, idx) => ({ ...label, originalIndex: idx })) // Add original index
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
                    .map((label, idx) => ({ ...label, originalIndex: idx })) // Add original index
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
                    .map((label, idx) => ({ ...label, originalIndex: idx })) // Add original index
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

{
  /* {isModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <RoyaltiesModal
              onClose={handleCloseModal}
              assetId={selectedAssetId}
              labelIndex={labelIdx}
            />
          </div>
        </div>
      )}
      {isPerpetualModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <TermsModal
              onClose={handleCloseModal}
              assetId={selectedAssetId}
              labelIndex={labelIdx}
            />
          </div>
        </div>
      )}
      {isTypeOfLicenseModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <TypeOfLicenseModal
              onClose={handleCloseModal}
              assetId={selectedAssetId}
              labelIndex={labelIdx}
            />
          </div>
        </div>
      )}
      {isCopyrightModalOpen && (
        <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
          <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
            <CopyrightsModal
              onClose={handleCloseModal}
              assetId={selectedAssetId}
              labelIndex={labelIdx}
            />
          </div>
        </div>
      )} */
}
