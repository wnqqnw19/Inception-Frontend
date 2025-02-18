"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  createNFTForAuction,
  createNFTForSale,
  SaveAuctionAssets,
} from "@/services/auctionService";
import { toast, ToastContainer } from "react-toastify";
import { ethers } from "ethers";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

type FormData = {
  age: number | "";
  location: string;
  profession: string;
  talent: string;
  auctionItem: string;
};

interface LiveAuctionListItemSectionProps {
  handleNextBtn: () => void;
  handlePrevBtn: () => void;
}

const LiveAuctionListItemSection: React.FC<LiveAuctionListItemSectionProps> = ({
  handlePrevBtn,
}) => {
  const router = useRouter();
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const walletAddress = localStorage.getItem("walletAddress");

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    age: "",
    location: "",
    profession: "",
    talent: "",
    auctionItem: "",
  });

  const auctionState = useSelector((state: RootState) => state.auction);
  const {
    videoType,
    videoContent,
    subContent,
    selectedAssets,
    royalties,
    termsData,
    biddingPreferences,
    startDate,
    startTime,
    timeZone,
    liveDuration,
    biddingDuration,
    reminders,
  } = auctionState;

  if (videoType) localStorage.setItem("videoType", String(videoType));

  const groupAssets = useSelector(
    (state: RootState) => state.groupAsset.groupedAssets
  );

  // Format Data by Asset Unit
  const formattedData = {
    userId,
    token,
    walletAddress,
    videoType,
    videoContent,
    subContent,
    groups: groupAssets.map((group) => {
      const groupId = group.groupId;

      const assetsInGroup = selectedAssets.filter(
        (asset) => group.assetId === asset.number.toString()
      );

      const formattedAssets = assetsInGroup.map((asset) => {
        const assetId = asset.number.toString();
        return {
          title: asset.title,
          exclusive: asset.labels.find(
            (label) =>
              typeof label.text === "string" && label.text.includes("Exclusive")
          )?.text,
          transferrable: asset.labels.find(
            (label) =>
              typeof label.text === "string" &&
              label.text.includes("transferrable")
          )?.text,
          license: asset.labels.find(
            (label) =>
              typeof label.text === "string" && label.text.includes("License")
          )?.text,
          copyright: auctionState.copyrightTitle[assetId]?.title || null,
          term: termsData[assetId]?.selectedTerm || null,
          royalty:
            (royalties[assetId]?.standardPercentage &&
              `Guaranteed Royalties ${royalties[assetId]?.standardPercentage} to creator`) ||
            (royalties[assetId]?.guaranteedPercentage &&
              `Standard Royalties ${royalties[assetId]?.guaranteedPercentage} to creator`) ||
            "No Creator royalties",
        };
      });

      const price =
        biddingPreferences[groupId]?.fee ||
        biddingPreferences[groupId]?.startingBid;

      const priceType =
        (biddingPreferences[groupId]?.fee && "Sale") ||
        (biddingPreferences[groupId]?.startingBid && "Auction");

      const priceUnit =
        (biddingPreferences[groupId]?.fee &&
          biddingPreferences[groupId]?.feeCurrency) ||
        (biddingPreferences[groupId]?.startingBid &&
          biddingPreferences[groupId]?.startingBidCurrency);

      // Format wallets for the current group
      const wallets = biddingPreferences[groupId]?.wallets.map(
        (wallet: { address: string; percentage: number }) => ({
          address: wallet.address,
          percentage: wallet.percentage,
        })
      );

      return {
        groupId,
        assets: formattedAssets,
        price,
        priceType,
        priceUnit,
        wallets,
      };
    }),
    startDate,
    startTime,
    timeZone,
    liveDuration,
    biddingDuration,
    reminders,
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "age" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSubmit = async (): Promise<boolean> => {
    try {
      const response = await fetch(
        `${API_BASE_URL}/auction/saveOptionalListItem`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "ngrok-skip-browser-warning": "69420",
          },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        return true;
      } else {
        console.error("Failed to submit form data.");
        return false;
      }
    } catch (error) {
      console.error("Error submitting form data:", error);
      return false;
    }
  };

  const handleClickFinishBtn = async () => {
    // setLoading(true);
    // const { groups } = formattedData;

    // if (!groups || groups.length === 0) {
    //   toast.error("No assets available For NFT Creation");
    //   setLoading(false);
    //   return;
    // }

    // for (const group of groups) {
    //   const { assets, wallets } = group;

    //   if (!assets || assets.length === 0) {
    //     console.error("No assets found for group", group.groupId);
    //     continue;
    //   }

    //   const metadataURI = assets[0].title;

    //   const recipients = wallets.map((wallet) => wallet.address);
    //   const percentages = wallets.map((wallet) => wallet.percentage.toString());
    //   const stringPercentages: string[] = percentages.map(String);
    //   const percentageNumbers = stringPercentages.map((p) => BigInt(p));
    //   const minBid = group.price;
    //   const minBidInWei = BigInt(ethers.parseEther(group.price));

    //   console.log("Start Date:", startDate);
    //   console.log("Start Time:", startTime);
    //   console.log("Time Zone:", timeZone);

    //   const parsedStartDate = new Date(`${startDate} ${startTime}`);
    //   parsedStartDate.toLocaleString("en-US", {
    //     timeZone: timeZone,
    //   });

    //   console.log("Parsed Start Date:", parsedStartDate);

    //   const currentTime = new Date();

    //   console.log("Current Time:", currentTime);
    //   console.log("Current Time in seconds:", currentTime.getTime());
    //   const timeDifferenceSeconds = Math.floor(
    //     (parsedStartDate.getTime() - currentTime.getTime()) / 1000
    //   );

    //   let durationInSeconds = 0;
    //   let auctionDuration = 0;

    //   if (biddingDuration.unit === "days") {
    //     durationInSeconds = biddingDuration.value * 24 * 60 * 60;
    //   } else if (biddingDuration.unit === "hours") {
    //     durationInSeconds = biddingDuration.value * 60 * 60;
    //   } else if (biddingDuration.unit === "minutes") {
    //     durationInSeconds = biddingDuration.value * 60;
    //   }
    //   console.log("Duration in seconds:", durationInSeconds);
    //   console.log("Time difference in seconds:", timeDifferenceSeconds);
    //   auctionDuration = durationInSeconds + timeDifferenceSeconds;

    //   console.log("Auction Duration:", auctionDuration);

    //   try {
    //     if (group.priceType === "Sale") {
    //       console.log("Creating NFT for Sale...");
    //       const response = await createNFTForSale(
    //         metadataURI,
    //         group.price,
    //         recipients,
    //         stringPercentages
    //       );

    //       if (response.success) {
    //         toast.success("NFT created for sale successfully");
    //       } else {
    //         toast.error("User rejected");
    //       }
    //     } else if (group.priceType === "Auction") {
    //       console.log("Creating NFT for Auction...");
    //       const response = await createNFTForAuction(
    //         metadataURI,
    //         minBid,
    //         auctionDuration,
    //         recipients,
    //         stringPercentages
    //       );

    //       if (response.success) {
    //         console.log("NFT created for Auction successfully");
    //         toast.success("NFT created for Auction successfully");
    //       } else {
    //         toast.error("User rejected");
    //       }
    //     }
    //   } catch (error: any) {
    //     console.error("Error creating NFT:", error);
    //     toast.error("Error creating NFT:" + error.message);
    //   }
    // }

    // await handleSubmit();

    // const response = await SaveAuctionAssets(formattedData);

    // if (!response || !response.success) {
    //   console.log(
    //     response?.responseData?.message || "Failed to save assets for auction"
    //   );
    //   setLoading(false);
    //   return;
    // }

    setLoading(false);
    router.push("/auction/summary");
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  return (
    <>
      <ToastContainer
        autoClose={5000}
        closeOnClick
        hideProgressBar={true}
        draggable
      />
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto"
      >
        <div className="flex flex-col gap-2 items-center mb-6 md:mb-10">
          <p className="text-page-title text-center">
            Inception Live Auction List Item
          </p>
          <p className="text-16 max-w-[570px] text-center">
            Hype your auction for the public to see on our homepage live feed.
            Answer some or all of these questions: (OPTIONAL)
          </p>
        </div>
        <div className="page-border-box">
          <div className="flex flex-col gap-1">
            <label htmlFor="age" className="text-20">
              How old are you?
            </label>
            <input
              type="text"
              name="age"
              id="age"
              value={formData.age === "" ? "" : formData.age}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="location" className="text-20">
              Where are you from?
            </label>
            <input
              type="text"
              name="location"
              id="location"
              value={formData.location}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="profession" className="text-20">
              What is your profession?
            </label>
            <input
              type="text"
              name="profession"
              id="profession"
              value={formData.profession}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="talent" className="text-20">
              What's your unique talent?
            </label>
            <input
              type="text"
              name="talent"
              id="talent"
              value={formData.talent}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="auctionItem" className="text-20">
              What are you auctioning?
            </label>
            <input
              type="text"
              name="auctionItem"
              id="auctionItem"
              value={formData.auctionItem}
              onChange={handleInputChange}
              className="input-style"
              placeholder="Please write down..."
            />
          </div>
        </div>
      </form>
      <div className="w-full flex justify-end md:pr-[174px] xl:pr-0">
        <div className="flex justify-center lg:justify-end items-end gap-6 my-[40px] sm:my-[45px]">
          <div className="flex justify-center items-center bg-gradient-to-r from-[#F26423] to-[#FEE403] w-[100px] sm:w-[182px] h-[36px] sm:h-[56px] rounded-full">
            <button
              className="previous-button"
              onClick={handleClickPreviousBtn}
            >
              <Image
                src="/creator/prev-arrow.svg"
                alt="Previous Icon"
                width={24}
                height={24}
                className="w-5 sm:w-6"
              />
              <span className="gradient-text">Previous</span>{" "}
            </button>
          </div>
          <button
            className="next-button"
            // disabled={loading}
            onClick={handleClickFinishBtn}
          >
            Finish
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
        </div>
      </div>
    </>
  );
};

export default LiveAuctionListItemSection;
