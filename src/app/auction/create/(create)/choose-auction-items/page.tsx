"use client";

import { useState } from "react";
import Image from "next/image";
import PreNextBtn from "@/components/PrevNextBtn";
import PlusIcon from "@/assets/images/creator/plus.svg";
import CheckMarkIcon from "@/assets/images/creator/check-mark.svg";
import assets from "@/data/asset";
import AssetBox from "@/components/AssetBox";
import AddAssetsModal from "@/components/modal/AddAssetsModal";
import UnscalpableTicketsModal from "@/components/modal/UnscalpableTicketsModal";
import FileUploadBeforeAuctionModal from "@/components/modal/FileUploadBeforeAuctionModal";
import TypeOfLicenseModal from "@/components/modal/TypeOfLicenseModal";
import TermsModal from "@/components/modal/TermsModal";

type Label = {
  text: string | number;
  isBorder: boolean;
  text_color: string;
};

type Asset = {
  number: number | string;
  title: string;
  hashtag: boolean;
  labels: Label[];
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

const AuctionItemsPage = () => {
  const [selectedRadioIndices, SetSelectedRadioIndices] = useState<number[]>(
    []
  );

  const handleRadioChange = (index: number) => {
    if (selectedRadioIndices.includes(index)) {
      SetSelectedRadioIndices((prev) => prev.filter((i) => i !== index));
    } else if (selectedRadioIndices.length < 3) {
      SetSelectedRadioIndices((prev) => [...prev, index]);
    } else {
      SetSelectedRadioIndices((prev) => [...prev, index]);
    }
  };

  // const [auctionItems, setAuctionItems] = useState<string[]>([
  //   "Digital video collectibles from the live stream",
  //   "Copyright rights for the live stream video",
  //   "Asset(s) (physical or digital) created during the live stream",
  //   "File upload (before auction, like OpenSea)",
  //   "Unscalpable Tickets",
  //   "Text Based Asset",
  // ]);

  // const addAsset = () => {
  //   setAuctionItems((prevItems) => [...prevItems, "New Asset"]);
  // };

  const [assetResults, setAssetResults] = useState<Asset[]>([]);

  const handleModalClose = () => {
    setisRoyaltiesModalVisible(false);

    setIsModalVisible(false);
    setUnscalpableTicketsModalVisible(false);
    setIsFileUploadModalVisible(false);
  };

  const [isRoyaltiesModalVisible, setisRoyaltiesModalVisible] = useState(false);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isUnscalpableTicketsModalVisible, setUnscalpableTicketsModalVisible] =
    useState(false);

  const [isFileUploadModalVisible, setIsFileUploadModalVisible] =
    useState(false);

  const handleAddCommonSelection = (btnIndex: number) => {
    const preselectIndices = [1, 2, 3];
    SetSelectedRadioIndices(preselectIndices);

    const result = getAssetsByIndex(btnIndex);
    setAssetResults(result);
  };

  const handleEdit = () => {};

  const handleAddPhysicalDigitalAsset = () => {
    setIsModalVisible(true);
  };
  const handleAddFileAsset = () => {
    setIsFileUploadModalVisible(true);
  };

  const handleAddUnscalpableTickets = () => {
    // setUnscalpableTicketsModalVisible(true);
    setisRoyaltiesModalVisible(true);
  };

  return (
    <div className="container pt-6 sm:pt-9 md:pt-0 mx-auto z-30 relative lg:px-10">
      <div className="max-w-full md:max-w-[1140px] mx-auto px-4 lg:px-0">
        {isRoyaltiesModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[70px] sm:mt-[100px]">
              <TypeOfLicenseModal onClose={handleModalClose} />
            </div>
          </div>
        )}
        {isModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[100px]">
              <AddAssetsModal onClose={handleModalClose} />
            </div>
          </div>
        )}
        {isUnscalpableTicketsModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[100px]">
              <UnscalpableTicketsModal onClose={handleModalClose} />
            </div>
          </div>
        )}

        {isFileUploadModalVisible && (
          <div className="fixed inset-0 flex justify-center items-center bg-black z-50 bg-opacity-50">
            <div className="bg-white max-md mx-auto rounded-lg relative max-h-[85vh] overflow-y-auto mt-[100px]">
              <FileUploadBeforeAuctionModal onClose={handleModalClose} />
            </div>
          </div>
        )}

        <div className="flex flex-col justify-center items-center mt-6 md:mt-[35px] lg:mt-[50px] gap-6 md:gap-10">
          <div className="flex flex-col w-full mx-auto">
            <p className="text-lg sm:text-[21px] md:text-[32px] leading-6 sm:leading-[26px] md:leading-[42px] font-medium md:font-bold mb-6 md:mb-10 text-black text-center">
              Choose Items to Auction
            </p>
            <div className="flex flex-col sm:flex-row justify-between items-start gap-5 sm:gap-3">
              <div className="flex flex-col gap-4 md:gap-8">
                {[1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-2 md:gap-[10px]"
                  >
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
                            ? " Digital video collectibles from the live stream"
                            : index == 2
                            ? "Copyright rights for the live stream video"
                            : "Asset(s) (physical or digital) created during the live stream"}
                        </span>
                      </div>
                    </div>

                    {selectedRadioIndices.includes(index) &&
                      (index === 1 ? (
                        <AssetBox
                          assets={[assets[0]]}
                          handleEdit={handleEdit}
                        />
                      ) : index === 2 ? (
                        <AssetBox
                          assets={[assets[1]]}
                          handleEdit={handleEdit}
                        />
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
                      <AssetBox assets={assetResults} handleEdit={handleEdit} />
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
                    className="flex items-center w-fit px-3 py-[2px] text-xs leading-4 font-medium rounded-[26px] bg-[#F264231F] text-[#F26423]"
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row justify-end w-full items-center gap-2">
              <div className="w-full flex justify-start mt-3 sm:mt-0">
                {" "}
                <button
                  onClick={() => console.log("Add assets")}
                  className="w-[162px] h-[35px] md:h-[40px] rounded-[4px] border border-black text-sm md:text-[18px] leading-5 md:leading-[26px] font-medium py-[7px] flex justify-center items-center"
                >
                  <Image
                    src={PlusIcon}
                    alt="Plus Icon"
                    width={16}
                    height={16}
                  />
                  <span className="sm:ml-2 text-[sm:text-[18px] leading-[26px] font-medium">
                    Add Asset
                  </span>
                </button>
              </div>
              <PreNextBtn
                prevRouter="/auction/create/choose-sports"
                nextRouter="/auction/create/select-copies-amount"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuctionItemsPage;
