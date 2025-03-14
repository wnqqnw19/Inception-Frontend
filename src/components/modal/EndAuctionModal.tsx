import React, { useEffect } from "react";
import { useState } from "react";
import Image from "next/image";
import ModalCancelIcon from "@/assets/images/bidder/modal-cancel.svg";
import { getAuctionBidderStatus, getAuctionNFTById } from "@/api/asset";
import { AuctionNFTById } from "@/types";
import { CustomSpinner } from "../ui/CustomSpinner";
import { uploadToPinata } from "@/utils/pinata";
import { endNFTAuction } from "@/services/auctionService";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import FileUploadImage from "@/assets/images/creator/file_upload.png";
import axios from "axios";

const PINATA_API_KEY = process.env.NEXT_PUBLIC_PINATA_API_KEY;
const PINATA_API_SECRET = process.env.NEXT_PUBLIC_PINATA_API_SECRET;

interface EndAuctionModalProps {
  auction_id: number;
  setAuctionEnded: (ended: boolean) => void;
  onClose: () => void;
  setNftTransferConfirm: (confirm: boolean) => void;
}
const capitalizeFirstLetter = (text: string) => {
  if (!text) return text;
  return text.charAt(0).toUpperCase() + text.slice(1);
};

export const EndAuctionModal = ({
  auction_id,
  onClose,
  setAuctionEnded,
  setNftTransferConfirm,
}: EndAuctionModalProps) => {
  const [auctionNft, setAuctionNft] = useState<AuctionNFTById>();

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isTransfering, setIsTransfering] = useState(false);
  const [ipfsHash, setIpfsHash] = useState<string>("");
  const [ishighestBidderExist, setHighestBidderExist] = useState(false);

  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedFileIpfsUrl, setUploadedFileIpfsUrl] = useState("");

  useEffect(() => {
    const fetchAuctionBidderStatus = async () => {
      const bidder_status = await getAuctionBidderStatus(auction_id.toString());
      if (bidder_status.highestBidder !== null) {
        setHighestBidderExist(true);
      }
    };

    fetchAuctionBidderStatus();
  }, [auction_id]);

  useEffect(() => {
    if (ishighestBidderExist) {
      const fetchAuctionNft = async () => {
        const auctionNftById = await getAuctionNFTById(auction_id.toString());
        setAuctionNft(auctionNftById);
      };

      fetchAuctionNft();
    }
  }, [auction_id, ishighestBidderExist]);

  const handleEditClick = (title: string) => {
    setIsEditing(true);
    setTitle(title);
  };

  const handleSaveClick = async () => {
    setLoading(true);

    const cleanAssetData = (asset: any) => {
      const cleanedAsset: any = { ...asset };
      delete cleanedAsset.id;

      if (cleanedAsset.royalty) {
        delete cleanedAsset.royalty.id;
        Object.keys(cleanedAsset.royalty).forEach((key) => {
          if (
            cleanedAsset.royalty[key] === null ||
            cleanedAsset.royalty[key] === "" ||
            cleanedAsset.royalty[key] === undefined
          ) {
            delete cleanedAsset.royalty[key];
          }
        });
      }

      Object.keys(cleanedAsset).forEach((key) => {
        if (
          cleanedAsset[key] === null ||
          cleanedAsset[key] === "" ||
          cleanedAsset[key] === undefined
        ) {
          delete cleanedAsset[key];
        }
      });

      return cleanedAsset;
    };

    const metadata = {
      title: title,
      description: auctionNft?.description,
      assets: auctionNft?.assets.map(cleanAssetData),
    };
    try {
      const ipfsName = `auction_${auction_id}_metadata_${new Date().toISOString()}.json`;

      const IpfsHash = await uploadToPinata(metadata, ipfsName);
      setIpfsHash(IpfsHash);
      setLoading(false);
      setIsEditing(false);
      setIsSaved(true);
      console.log("Data pinned to IPFS:", IpfsHash);
      alert(`Data successfully uploaded to IPFS: ${IpfsHash}`);
    } catch (error) {
      console.error("Error saving auction data to IPFS", error);
      alert("Failed to upload data to IPFS");
    }
  };

  const handleTransferClick = async () => {
    if (!ipfsHash) {
      console.error("Please upload data to IPFS first");
      return;
    }
    const finalMetadataURI = `https://ipfs.io/ipfs/${ipfsHash}`;
    console.log("Transfer metadata link:", finalMetadataURI);

    try {
      const auctionId = Number(auction_id);
      const result = await endNFTAuction(auctionId, finalMetadataURI);
      if (result.success) {
        setAuctionEnded(true);
        setNftTransferConfirm(true);
        toast.success("Auction ended successfully!");
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      console.error("Error in handleEndAuction", error);
      toast.error("Failed to end the auction");
    }
    onClose();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUploadFileToIpfs = async (index: number) => {
    if (selectedFile) {
      if (!PINATA_API_KEY || !PINATA_API_SECRET) {
        throw new Error("Pinata credentials not configured");
      }
      const formData = new FormData();
      const fileIpfsName = `auction_${auction_id}_${
        selectedFile.name
      }_${new Date().toISOString()}.json`;

      formData.append("file", selectedFile, fileIpfsName);

      try {
        const response = await axios.post(
          "https://api.pinata.cloud/pinning/pinFileToIPFS",
          formData,
          {
            maxBodyLength: Infinity,
            headers: {
              pinata_api_key: PINATA_API_KEY!,
              pinata_secret_api_key: PINATA_API_SECRET!,
            },
          }
        );
        toast.info("File uploaded successfully!");
        if (response) {
          const uploadedFileIpfsUrl = `https://fuchsia-necessary-ox-906.mypinata.cloud/ipfs/${response.data.IpfsHash}`;
          setUploadedFileIpfsUrl(uploadedFileIpfsUrl);
        }
      } catch (error: any) {
        console.error("Error uploading file:", error);
      }
    }
  };

  return (
    <>
      <div className="w-full h-full flex justify-center items-center relative">
        <ToastContainer
          autoClose={2000}
          closeOnClick
          hideProgressBar={true}
          draggable
        />
        <div className="flex flex-col justify-center items-center bg-white rounded-2xl border relative">
          {!ishighestBidderExist && (
            <button
              className="absolute top-6 right-6 text-gray-600 hover:text-gray-800"
              onClick={onClose}
            >
              <Image
                src={ModalCancelIcon}
                alt="Cancel Modal"
                width={20}
                height={20}
              />
            </button>
          )}

          {!ishighestBidderExist ? (
            <div className="relative flex flex-col items-start gap-6 px-10 py-12 min-w-[700px] h-[350px]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <h2 className="text-3xl leading-4xl font-bold">No Bidder!</h2>
              </div>
              <div className="absolute right-5 bottom-5">
                <button
                  onClick={onClose}
                  className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[180px] h-[53px] py-4 px-8 rounded-full text-base font-bold"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-start gap-6 px-10 py-12">
              <div className="flex justify-center w-full">
                <h2 className="text-2xl font-bold text-center">
                  Finalize Auction Metadata
                </h2>
              </div>

              <div className="flex flex-col gap-5 min-w-[700px] min-h-[500px] justify-between">
                {auctionNft ? (
                  <div className="flex flex-col gap-2 divide-y divide-gray">
                    <div className="text-black flex flex-row gap-3 pt-2 pb-1 h-[55px] items-center">
                      <label className="text-base font-bold min-w-[150px]">
                        Title:
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          className="text-base max-w-[500px] w-full py-2 px-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      ) : (
                        <p className="text-base max-w-[500px]">
                          {auctionNft.title}
                        </p>
                      )}
                    </div>

                    <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                      <label className="text-base font-bold min-w-[150px]">
                        Description:
                      </label>
                      <p className="text-base max-w-[500px]">
                        {auctionNft?.description}
                      </p>
                    </div>

                    {auctionNft.assets.map((asset, index) => (
                      <div key={index}>
                        <div className="text-black flex flex-row justify-between gap-3 pt-2 pb-1">
                          <div className="flex items-center ">
                            <label className="text-base font-bold min-w-[150px]">
                              {capitalizeFirstLetter(asset.type)} URL:
                            </label>
                            <p className="text-base max-w-[500px] break-words pl-[10px]">
                              {uploadedFileIpfsUrl
                                ? uploadedFileIpfsUrl
                                : selectedFile
                                ? selectedFile.name
                                : asset.url}
                            </p>
                          </div>
                          {asset.type == "audio" && (
                            <div className="flex items-center gap-1">
                              {selectedFile && (
                                <button
                                  onClick={() => handleUploadFileToIpfs(index)}
                                  className="bg-blue-500 text-white px-3 py-[1px] text-[13px] rounded"
                                >
                                  Save
                                </button>
                              )}
                              <div
                                className="hover:cursor-pointer"
                                onClick={() =>
                                  document
                                    .getElementById("file-upload")
                                    ?.click()
                                }
                              >
                                <Image
                                  src={FileUploadImage}
                                  alt="file upload"
                                  width={25}
                                  height={25}
                                />
                                <input
                                  type="file"
                                  onChange={handleFileChange}
                                  className="hidden"
                                  id="file-upload"
                                />
                              </div>
                            </div>
                          )}
                           {asset.type == "video" && (
                            <div className="flex items-center gap-1">
                              {selectedFile && (
                                <button
                                  onClick={() => handleUploadFileToIpfs(index)}
                                  className="bg-blue-500 text-white px-3 py-[1px] text-[13px] rounded"
                                >
                                  Save
                                </button>
                              )}
                              <div
                                className="hover:cursor-pointer"
                                onClick={() =>
                                  document
                                    .getElementById("file-upload")
                                    ?.click()
                                }
                              >
                                <Image
                                  src={FileUploadImage}
                                  alt="file upload"
                                  width={25}
                                  height={25}
                                />
                                <input
                                  type="file"
                                  onChange={handleFileChange}
                                  className="hidden"
                                  id="file-upload"
                                />
                              </div>
                            </div>
                          )}
                        </div>

                        {asset.exclusivity && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Exclusivity:
                            </label>
                            <p className="text-base max-w-[500px]">
                              {asset.exclusivity}
                            </p>
                          </div>
                        )}

                        {asset.transferType && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Transfer Type:
                            </label>
                            <p className="text-base max-w-[500px]">
                              {asset.transferType}
                            </p>
                          </div>
                        )}

                        {asset.duration && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Duration:
                            </label>
                            <p className="text-base max-w-[500px]">
                              {asset.duration}
                            </p>
                          </div>
                        )}

                        {asset.geography && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Geography:
                            </label>
                            <p className="text-base max-w-[500px]">
                              {asset.geography}
                            </p>
                          </div>
                        )}

                        {asset.transferrability && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Transferability:
                            </label>
                            <p className="text-base max-w-[500px]">
                              {asset.transferrability}
                            </p>
                          </div>
                        )}

                        {asset.exclusivity.includes("Non-Exclusive") && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Template:
                            </label>
                            <p className="text-base max-w-[500px]">
                              Spark Non-Exclusive License v.1 (with IPFS link)
                            </p>
                          </div>
                        )}
                        {asset?.royalty && (
                          <div className="text-black flex flex-row gap-3 pt-2 pb-1">
                            <label className="text-base font-bold min-w-[150px]">
                              Royalty:
                            </label>
                            <p className="text-base max-w-[500px]">
                              Creator: {asset.royalty.creator}, &nbsp; &nbsp;
                              Inception: {asset.royalty.inception}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="w-full md:h-[450px] bg-white flex items-center justify-center">
                    <CustomSpinner />
                  </div>
                )}

                <div className="flex justify-end gap-3">
                  {isEditing ? (
                    <button
                      onClick={handleSaveClick}
                      className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[180px] h-[53px] py-4 px-8 rounded-full text-base font-bold"
                    >
                      Save
                      {loading && (
                        <svg
                          className="animate-spin -ml-1 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                      )}
                    </button>
                  ) : (
                    <button
                      onClick={() =>
                        handleEditClick(auctionNft?.title as string)
                      }
                      className="flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[180px] h-[53px] py-4 px-8 rounded-full text-base font-bold"
                    >
                      Edit
                    </button>
                  )}
                  <button
                    disabled={!isSaved}
                    onClick={handleTransferClick}
                    className={`flex justify-center items-center gap-3 bg-gradient-to-r from-[#F26423] to-[#FEE403] text-white w-[180px] h-[53px] py-4 px-8 rounded-full text-base font-bold ${
                      !isSaved ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    Transfer
                    {isTransfering && (
                      <svg
                        className="animate-spin -ml-1 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
