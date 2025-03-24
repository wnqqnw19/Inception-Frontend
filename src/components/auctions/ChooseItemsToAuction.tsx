"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PlusIcon from "@/assets/images/creator/plus.svg";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";
import assets from "@/data/asset";
import AssetBox from "@/components/asset-box/AssetBox";
import AddAssetsModal from "@/components/modal/AddAssetsModal";
import UnscalpableTicketsModal from "@/components/modal/UnscalpableTicketsModal";
import FileUploadBeforeAuctionModal from "@/components/modal/FileUploadBeforeAuctionModal";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/redux/store";
import {
  appendSelectedAssets,
  setSelectedAssets,
  setSelectedItemIndices,
} from "@/redux/slices/auctionSlice";
import { Asset } from "next/font/google";
import PreviousNextBtn from "../ui/PreviousNextBtn";
import { toast } from "react-toastify";

type Label = {
  text: string;
  isBorder: boolean;
  text_color: string;
};

type Asset = {
  number: number;
  title: string;
  hashtag: boolean;
  labels: Label[];
};

type UpdatedRoyalty = {
  assetId: number;
  labelIndex: number;
  royalty: string;
};
const quickAdd = [
  {
    id: 11,
    text: "Song",
  },
  {
    id: 12,
    text: "Physical Art",
  },
  {
    id: 13,
    text: "Digital Art",
  },
  {
    id: 14,
    text: "Invention Sale",
  },
];

function getAssetsByIndex(index: number) {
  switch (index) {
    case 11:
      return [assets[4], assets[5]];
    case 12:
      return [assets[6], assets[7], assets[9]];
    case 13:
      return [assets[6]];
    case 14:
      return [assets[13]];

    default:
      return [assets[4]];
  }
}

function getAssetsByTitle(titles: string[]): any[] {
  return titles.flatMap((title: string) => {
    if (title.includes("Mp3 file")) {
      return [assets[2]];
    }
    if (title.includes("Wav file")) {
      return [assets[3]];
    }
    if (title.includes("Copyright rights (including files)")) {
      return [assets[5]];
    }
    if (title.includes("Apple LOGIC File")) {
      return [assets[4]];
    }
    if (title.includes("Digital Art")) {
      return [assets[6]];
    }
    if (title.includes("Physical Art")) {
      return [assets[7]];
    }
    if (title.includes("Copyright Rights to Digital Art")) {
      return [assets[8]];
    }
    if (title.includes("Copyright Rights to Physical Art")) {
      return [assets[9]];
    }
    if (title.includes("Patent Sale")) {
      return [assets[12]];
    }
    if (title.includes("Patent License")) {
      return [assets[13]];
    }
    if (title.includes("Patent Exclusive License")) {
      return [assets[14]];
    }
    if (title.includes("Physical Article")) {
      return [assets[15]];
    }
    if (title.includes("Copyright rights (including docs)")) {
      return [assets[10], assets[11]];
    }
    if (title.includes("Trademark Sale")) {
      return [assets[16]];
    }

    return []; // If no matches, return an empty array.
  });
}

interface ChooseItemsToAuctionSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const ChooseItemsToAuctionSection: React.FC<
  ChooseItemsToAuctionSectionProps
> = ({ handleNextBtn, handlePrevBtn }) => {
  const dispatch = useDispatch<AppDispatch>();

  const storedAssets = useSelector<RootState>(
    (state) => state.auction.selectedAssets
  ) as Asset[];

  const selectedAssetIndices = useSelector<RootState>(
    (state) => state.auction.selectedIndices
  ) as number[];

  const [selectedRadioIndices, setSelectedRadioIndices] =
    useState<number[]>(selectedAssetIndices);
  const [assetResults, setAssetResults] = useState<Asset[]>(storedAssets);
  const [addAssetResults, setAddAssetResults] = useState<Asset[]>([]);

  const [updatedRoyalties, setUpdatedRoyalties] = useState<UpdatedRoyalty>();

  const handleRadioChange = (index: number) => {
    if (selectedRadioIndices.includes(index)) {
      setSelectedRadioIndices((prev) => prev.filter((i) => i !== index));
    } else if (selectedRadioIndices.length < 3) {
      setSelectedRadioIndices((prev) => [...prev, index]);
    } else {
      setSelectedRadioIndices((prev) => [...prev, index]);
    }
  };

  const handleModalClose = () => {
    setIsModalVisible(false);
    setUnscalpableTicketsModalVisible(false);
    setIsFileUploadModalVisible(false);
  };

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isUnscalpableTicketsModalVisible, setUnscalpableTicketsModalVisible] =
    useState(false);

  const [isFileUploadModalVisible, setIsFileUploadModalVisible] =
    useState(false);

  const handleAddCommonSelection = (btnIndex: number) => {
    const preselectIndices = [1, 2, 3];
    setSelectedRadioIndices(preselectIndices);

    const result = getAssetsByIndex(btnIndex);
    setAssetResults(result);
    setAddAssetResults(result);
  };

  const handleModalSelection = (selectedTitles: string[]) => {
    if (!Array.isArray(selectedTitles) || selectedTitles.length === 0) {
      console.error("No valid selected titles provided.");
      return;
    }

    const addAssetResults = getAssetsByTitle(selectedTitles);

    setAssetResults((prevAssets) => [...prevAssets, ...addAssetResults]);
    setAddAssetResults((prevAssets) => [...prevAssets, ...addAssetResults]);

    if (addAssetResults.length > 0) {
    } else {
      console.warn("No assets found for the selected titles.");
    }

    setIsModalVisible(false);
  };

  const handleAddPhysicalDigitalAsset = () => {
    setIsModalVisible(true);
  };
  const handleAddFileAsset = () => {
    setIsFileUploadModalVisible(true);
  };

  const handleAddUnscalpableTickets = () => {
    setUnscalpableTicketsModalVisible(true);
  };

  useEffect(() => {
    const selectedAssets: Asset[] = selectedRadioIndices
      .map((index) => {
        if (index === 1) {
          return assets[0];
        }
        if (index === 2) {
          return assets[1];
        }
        if (index === 3) {
          return assetResults;
        } else {
          return [];
        }
      })
      .flat();
    setAssetResults(selectedAssets);
  }, [selectedRadioIndices]);

  useEffect(() => {
    const updatedAssets = assetResults.map((assetResult) => {
      const updatedLabels = assetResult.labels
        .map((label) => {
          if (assetResult.number === updatedRoyalties?.assetId) {
            if (
              label.text === "Creator Royalties" &&
              label.text_color === "#7030A0"
            ) {
              return {
                ...label,
                text: updatedRoyalties.royalty,
              };
            }
          }
          return label;
        })
        .filter((label): label is Label => label !== undefined);

      return {
        ...assetResult,
        labels: updatedLabels,
      };
    });

    setAssetResults(updatedAssets);
  }, [updatedRoyalties]);

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  const handleClickNextBtn = () => {
    const allAssetValid = assetResults.every((asset) => {
      if (asset.title.includes("No Creator Royalties")) {
        return true;
      }

      for (const label of asset.labels) {
        if (
          label.text_color === "#7030A0" &&
          label.text === "Creator Royalties"
        ) {
          return false;
        }
      }
      return true;
    });

    if (allAssetValid) {
      dispatch(setSelectedAssets(assetResults));
      dispatch(setSelectedItemIndices(selectedRadioIndices));
      handleNextBtn();
    } else {
      toast.error(
        "Please set the required creator royalties for all selected assets."
      );
      console.error(
        "Please set the required creator royalties for all selected assets."
      );
    }
  };

  return (
    <>
      <div className="flex flex-col w-full mx-auto">
        {isModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-2 rounded-lg relative max-h-[85vh] overflow-y-auto mt-[100px]">
              <AddAssetsModal
                onClose={handleModalClose}
                onSelection={handleModalSelection}
              />
            </div>
          </div>
        )}
        {isUnscalpableTicketsModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-2 rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
              <UnscalpableTicketsModal onClose={handleModalClose} />
            </div>
          </div>
        )}
        {isFileUploadModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-2 rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
              <FileUploadBeforeAuctionModal onClose={handleModalClose} />
            </div>
          </div>
        )}

        <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
          Choose Items to Auction
        </p>
        <div className="flex flex-col sm:flex-row justify-between items-start gap-5 sm:gap-3">
          <div className="flex flex-col gap-4 md:gap-8">
            {[1, 2, 3].map((index) => (
              <div key={index} className="flex flex-col gap-2 md:gap-[10px]">
                <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center w-full gap-2 md:gap-0">
                  <div
                    className="flex items-center gap-2"
                    onClick={() => handleRadioChange(index)}
                  >
                    {selectedRadioIndices.includes(index) ? (
                      <Image
                        src={CheckMarkIcon}
                        alt="Check Mark Icon"
                        width={20}
                        height={20}
                        className="min-w-5 md:min-w-6"
                      />
                    ) : (
                      <div className="min-w-5 h-5 md:min-w-6 md:h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                    )}
                    <span className="text-base md:text-xl font-normal leading-5 md:leading-8">
                      {index == 1
                        ? "Digital video collectibles from the live stream"
                        : index == 2
                        ? "Copyright rights for the live stream video"
                        : "Asset(s) (physical or digital) created during the live stream"}
                    </span>
                  </div>
                </div>

                {selectedRadioIndices.includes(index) &&
                  (index === 1 ? (
                    <>
                      {storedAssets.length === 0 ? (
                        <AssetBox
                          assets={[assets[0]]}
                          updatedRoyalties={setUpdatedRoyalties}
                        />
                      ) : (
                        storedAssets.map((assetResult) => {
                          if (assetResult.number === 1) {
                            return (
                              <AssetBox
                                key={assetResult.number}
                                assets={[assetResult]}
                                updatedRoyalties={setUpdatedRoyalties}
                              />
                            );
                          }
                          return null;
                        })
                      )}
                    </>
                  ) : index === 2 ? (
                    <>
                      {storedAssets.length === 0 ? (
                        <AssetBox
                          assets={[assets[1]]}
                          updatedRoyalties={setUpdatedRoyalties}
                        />
                      ) : (
                        storedAssets.map((assetResult) => {
                          if (assetResult.number === 2) {
                            return (
                              <AssetBox
                                key={assetResult.number}
                                assets={[assetResult]}
                                updatedRoyalties={setUpdatedRoyalties}
                              />
                            );
                          }
                          return null;
                        })
                      )}
                    </>
                  ) : (
                    <button
                      onClick={() => handleAddPhysicalDigitalAsset()}
                      className="w-[134px] h-[38px] ml-8 rounded-[4px] border border-black px-3 py-[7px] flex justify-center items-center"
                    >
                      <Image
                        src={PlusIcon}
                        alt="Plus Icon"
                        width={16}
                        height={16}
                      />
                      <span className="sm:ml-2 text-base leading-[23px] font-medium ">
                        Add Asset
                      </span>
                    </button>
                  ))}
                {index == 3 && selectedRadioIndices.includes(index) && (
                  <>
                    {storedAssets.length === 0 ? (
                      <AssetBox
                        assets={addAssetResults}
                        updatedRoyalties={setUpdatedRoyalties}
                      />
                    ) : (
                      storedAssets.map((assetResult) => {
                        if (assetResult.number > 2) {
                          return (
                            <AssetBox
                              key={assetResult.number}
                              assets={[assetResult]}
                              updatedRoyalties={setUpdatedRoyalties}
                            />
                          );
                        }
                        return null;
                      })
                    )}
                  </>
                )}
              </div>
            ))}

            <div key={4} className="flex flex-col gap-2 md:gap-[10px]">
              <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center w-full gap-2 md:gap-0">
                <div
                  className="flex items-center gap-2"
                  onClick={() => handleRadioChange(4)}
                >
                  {selectedRadioIndices.includes(4) ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={20}
                      height={20}
                      className="min-w-5 md:min-w-6"
                    />
                  ) : (
                    <div className="min-w-5 h-5 md:min-w-6 md:h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                  )}
                  <span className="text-base md:text-xl font-normal leading-5 md:leading-8">
                    File upload (before auction, like OpenSea)
                  </span>
                </div>
              </div>
              {selectedRadioIndices.includes(4) && (
                <button
                  onClick={() => handleAddFileAsset()}
                  className="w-[134px] h-[38px] ml-8 rounded-[4px] border border-black px-3 py-[7px] flex justify-center items-center"
                >
                  <Image
                    src={PlusIcon}
                    alt="Plus Icon"
                    width={16}
                    height={16}
                  />
                  <span className="sm:ml-2 text-base leading-[23px] font-medium ">
                    Add Asset
                  </span>
                </button>
              )}
            </div>

            <div key={5} className="flex flex-col gap-2 md:gap-[10px]">
              <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center w-full gap-2 md:gap-0">
                <div
                  className="flex items-center gap-2"
                  onClick={() => handleRadioChange(5)}
                >
                  {selectedRadioIndices.includes(5) ? (
                    <Image
                      src={CheckMarkIcon}
                      alt="Check Mark Icon"
                      width={20}
                      height={20}
                      className="min-w-5 md:min-w-6"
                    />
                  ) : (
                    <div className="min-w-5 h-5 md:min-w-6 md:h-6 border-2 border-[#00000050] rounded-full flex items-center justify-center"></div>
                  )}
                  <span className="text-base md:text-xl font-normal leading-5 md:leading-8">
                    Unscalpable Tickets
                  </span>
                </div>
              </div>
              {selectedRadioIndices.includes(5) && (
                <button
                  onClick={() => handleAddUnscalpableTickets()}
                  className="w-[134px] h-[38px] ml-8 rounded-[4px] border border-black px-3 py-[7px] flex justify-center items-center"
                >
                  <Image
                    src={PlusIcon}
                    alt="Plus Icon"
                    width={16}
                    height={16}
                  />
                  <span className="sm:ml-2 text-base leading-[23px] font-medium ">
                    Add Asset
                  </span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-5 w-[135px] px-[15px] py-3 border-[1px] border-[#F2642333] rounded-[4px]">
            <p>Quick Add</p>
            {quickAdd.map(({ id, text }) => (
              <button
                key={id}
                onClick={() => handleAddCommonSelection(id)}
                className="flex items-center w-fit px-[10px] py-[2px] text-xs leading-4 font-medium rounded-[26px] bg-[#F264231F] text-[#F26423]"
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        {/* <div className="flex flex-col sm:flex-row justify-end w-full items-center gap-2">
          <div className="w-full flex justify-start mt-3 sm:mt-5">
            {" "}
            <button
              onClick={() => console.log("Add assets")}
              className="w-[162px] h-[35px] md:h-[40px] rounded-[4px] border border-black text-sm md:text-[18px] leading-5 md:leading-[26px] font-medium py-[7px] flex justify-center items-center"
            >
              <Image src={PlusIcon} alt="Plus Icon" width={16} height={16} />
              <span className="sm:ml-2 text-18">Add Asset</span>
            </button>
          </div>
        </div> */}
      </div>

      <PreviousNextBtn
        handleClickPreviousBtn={handleClickPreviousBtn}
        handleClickNextBtn={handleClickNextBtn}
      />
    </>
  );
};
export default ChooseItemsToAuctionSection;
