"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import {
  createNFTForAuction,
  createNFTForSale,
  SaveAuctionAssets,
  SaveNFTForAuction,
} from "@/services/auctionService";
import { toast } from "react-toastify";
import { ethers } from "ethers";
import _ from "lodash"; 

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

interface GroupedNFT {
  groupId: number;
  assets: any[];
  wallets: {
    address: string;
    percentage: number;
  }[];
  price: string;
  priceUnit: string;
  priceType: string;
}

const extractCreatorRoyalty = (royaltyText: string): string => {
  const match = royaltyText.match(/\d+/);
  return match ? `${match[0]}%` : "0%";
};

const getInceptionRoyalty = (royaltyText: string): string => {
  if (royaltyText.includes("Guaranteed Royalties")) {
    return "3%";
  } else if (royaltyText.includes("Standard Royalties")) {
    return "2%";
  }
  return "0%";
};

const convertGroupToNFTAssets = (group: any) => {
  return group.assets.map((asset: any) => ({
    type: asset.title.toLowerCase().includes("mp3")
      ? "audio"
      : asset.title.toLowerCase().includes("video")
      ? "video"
      : asset.title.toLowerCase().includes("copyright")
      ? "copyright"
      : "other",
    title: asset.title,
    url: "",
    exclusivity: asset.exclusive,
    transferType: asset.transferrable,
    duration: asset.term || "",
    geography: "",
    transferrability: asset.transferrable,
    license: asset.license,
    copyright:
      asset.copyright || "Spark Non-Exclusive License v.1 (with IPFS link)",
    royalties: {
      creator: asset.royalty ? extractCreatorRoyalty(asset.royalty) : "0%",
      inception: asset.royalty ? getInceptionRoyalty(asset.royalty) : "0%",
    },
  }));
};

const LiveAuctionListItemSection: React.FC<LiveAuctionListItemSectionProps> = ({
  handlePrevBtn,
}) => {
  const router = useRouter();
  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");
  const [creator, setCreator] = useState<string>("");

  useEffect(() => {
    const storedCreator = localStorage.getItem("creator_name");
    setCreator(storedCreator || "");
  }, []);

  const walletAddress = localStorage.getItem("walletAddress") as string;

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    age: "",
    location: "",
    profession: "",
    talent: "",
    auctionItem: "",
  });

  const [metadata, setMetadata] = useState<any>(null);

  const auctionState = useSelector((state: RootState) => state.auction);
  console.log("Auction State:", auctionState);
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

  const user_id = localStorage.getItem("userId");
  const groupAssets = useSelector(
    (state: RootState) => state.groupAsset.groupedAssets
  );


const formattedData = {
  userId,
  token,
  walletAddress,
  videoType,
  videoContent,
  subContent,
  groups: Object.entries(
    _.groupBy(selectedAssets, (asset) => {
      // Match each asset to the groupId from groupAssets
      const match = groupAssets.find(
        (group) => group.assetId === asset.number.toString()
      );
      return match?.groupId ?? "ungrouped";
    })
  ).map(([groupId, assetsInGroup]) => {
    const formattedAssets = assetsInGroup.map((asset) => {
      const assetId = asset.number.toString();
      return {
        title: asset.title,
        exclusive: asset.labels.find(
          (label) =>
            typeof label.text === "string" &&
            label.text.includes("Exclusive")
        )?.text,
        transferrable: asset.labels.find(
          (label) =>
            typeof label.text === "string" &&
            label.text.includes("transferrable")
        )?.text,
        license: asset.labels.find(
          (label) =>
            typeof label.text === "string" &&
            label.text.includes("License")
        )?.text,
        copyright: auctionState.copyrightTitle[assetId]?.title || null,
        term: termsData[assetId]?.selectedTerm || null,
        royalty:
          (royalties[assetId]?.standardPercentage &&
            `Standard Royalties ${royalties[assetId]?.standardPercentage} to creator`) ||
          (royalties[assetId]?.guaranteedPercentage &&
            `Guaranteed Royalties ${royalties[assetId]?.guaranteedPercentage} to creator`) ||
          "No Creator royalties",
      };
    });

    const numericGroupId = parseInt(groupId, 10);
    const price =
      biddingPreferences[numericGroupId]?.fee ||
      biddingPreferences[numericGroupId]?.startingBid;

    const priceType =
      (biddingPreferences[numericGroupId]?.fee && "Sale") ||
      (biddingPreferences[numericGroupId]?.startingBid && "Auction");

    const priceUnit =
      (biddingPreferences[numericGroupId]?.fee &&
        biddingPreferences[numericGroupId]?.feeCurrency) ||
      (biddingPreferences[numericGroupId]?.startingBid &&
        biddingPreferences[numericGroupId]?.startingBidCurrency);

    const wallets = biddingPreferences[numericGroupId]?.wallets.map(
      (wallet: { address: string; percentage: number }) => ({
        address: wallet.address,
        percentage: wallet.percentage,
      })
    );

    return {
      groupId: parseInt(groupId),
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
  useEffect(() => {
    console.log(formattedData);
  }, [formattedData]);

  // Detailed Metadata
  // const metadata = {
  //   title: `[Name of Artwork/song given after auction] by ${creator}`,
  //   description: `A unique Spark capturing the live ${videoContent} video by ${creator} on ${startDate}.`,
  //   associated_artwork: "",
  //   video_url: "",
  //   audio_url: "",
  //   attributes: {
  //     creator: `${creator}`,
  //     mood_theme: "",
  //     key: "",
  //     bpm: "",
  //     date_created: "",
  //     session_details: "",
  //     collaborators: "",
  //     limited_edition: "",
  //   },
  //   royalties: {
  //     creator: "5%",
  //     inception: "20%",
  //   },
  //   license: "",
  //   features: {
  //     dynamic_metadata: "",
  //     unlockable_content: "",
  //     provenance_data: "",
  //   },
  // };

  const nft = {
    title: `[Name of Artwork/song given after auction] by ${creator}`,
    description: `A unique Spark capturing the live ${videoContent} video by ${creator} on ${startDate}.`,
    associated_artwork: "",
    assets: [
      {
        type: "audio",
        title: "",
        url: "ipfs://mp3-file",
        exclusivity: "",
        transferType: "",
        duration: "",
        geography: "",
        transferrability: "",
        license: "ipfs://license-file",
        copyright: "Spark Non-Exclusive License v.1 (with IPFS link)",
        royalties: {
          creator: "5%",
          inception: "20%",
        },
      },
    ],
  };

  const groupedNFTs = formattedData.groups.reduce<GroupedNFT[]>(
    (acc, group) => {
      const existingGroup = acc.find(
        (g) => g.groupId === Number(group.groupId)
      );

      if (existingGroup) {
        existingGroup.assets.push(...convertGroupToNFTAssets(group));
      } else {
        acc.push({
          groupId: Number(group.groupId),
          assets: convertGroupToNFTAssets(group),
          wallets: group.wallets,
          price: group.price,
          priceUnit: group.priceUnit,
          priceType: group.priceType,
        });
      }
      return acc;
    },
    []
  );

  useEffect(() => {
    console.log("GroupedNFTs:", groupedNFTs);
  }, [groupedNFTs]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: name === "age" ? (value === "" ? "" : Number(value)) : value,
    }));
  };

  const handleSaveOptionalListItem = async (): Promise<boolean> => {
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
    setLoading(true);

    const { groups } = formattedData;

    if (!groups || groups.length === 0) {
      toast.error("No assets available For NFT Creation");
      setLoading(false);
      return;
    }

    const processedGroups = new Set();
    for (const group of groupedNFTs) {
      if (processedGroups.has(group.groupId)) {
        console.warn(`Skipping duplicate group: ${group.groupId}`);
        continue;
      }
      processedGroups.add(group.groupId);

      const { assets, wallets } = group;

      if (!assets || assets.length === 0) {
        console.error("No assets found for group", group.groupId);
        continue;
      }

      const metadataURI = assets[0].title;
      const recipients = wallets.map((wallet) => wallet.address);
      const stringPercentages = wallets.map((wallet) =>
        wallet.percentage.toString()
      );
      const minBid = group.price;
      const minBidInWei = BigInt(ethers.parseEther(group.price));
      const paymentToken = group.priceUnit;
      const paymentTokenAddress = walletAddress;

      const parsedStartDate = new Date(`${startDate} ${startTime}`);

      const validTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const options: Intl.DateTimeFormatOptions = {
        timeZone: timeZone || validTimeZone || 'UTC',
      };
      parsedStartDate.toLocaleString("en-US", options);
      const currentTime = new Date();

      const timeDifferenceSeconds = Math.floor(
        (parsedStartDate.getTime() - currentTime.getTime()) / 1000
      );

      let durationInSeconds = 0;

      if (biddingDuration.unit === "days") {
        durationInSeconds = biddingDuration.value * 24 * 60 * 60;
      } else if (biddingDuration.unit === "hours") {
        durationInSeconds = biddingDuration.value * 60 * 60;
      } else if (biddingDuration.unit === "minutes") {
        durationInSeconds = biddingDuration.value * 60;
      }

      const auctionDuration = durationInSeconds + timeDifferenceSeconds;

      try {
        if (group.priceType === "Sale") {
          console.log("Creating NFT for Sale...");
          const response = await createNFTForSale(
            metadataURI,
            group.price,
            recipients,
            stringPercentages,
            paymentToken,
            paymentTokenAddress
          );

          if (response.success) {
            toast.success("NFT created for sale successfully");
          } else {
            toast.error("User rejected");
          }
        } else if (group.priceType === "Auction") {
          console.log("Creating NFT for Auction...");
          const nft = {
            userId: Number(user_id),
            title: `[Name of Artwork/song given after auction] by ${creator}`,
            description: `A unique Spark capturing the live ${formattedData.videoContent} video by ${creator} on ${formattedData.startDate}.`,
            associated_artwork: "",
            assets: group.assets,
            additional_metadata: {
              video_type: formattedData.videoType,
              content_type: formattedData.videoContent,
              sub_content: formattedData.subContent,
              wallets: group.wallets,
            },
          };
          const response = await createNFTForAuction(
            metadataURI,
            minBid,
            auctionDuration,
            recipients,
            stringPercentages,
            paymentToken,
            paymentTokenAddress
          );

          console.log("NFT creation response:", response);

          if (response.success) {
            await new Promise((resolve) => setTimeout(resolve, 30000));
            const nftSavedResponse = await SaveNFTForAuction(nft);

            if (nftSavedResponse?.success) {
              toast.success("NFT created for Auction successfully");
            } else {
              toast.error("Failed to save NFT for Auction, please try again");
            }
          } else {
            toast.error("User rejected");
          }
        }
      } catch (error: any) {
        console.error("Error creating NFT:", error);
        toast.error("Error creating NFT: " + error.message);
      }
    }

    await handleSaveOptionalListItem();

    const response = await SaveAuctionAssets(formattedData);

    if (!response || !response.success) {
      console.log(
        response?.responseData?.message || "Failed to save assets for auction"
      );
      setLoading(false);
      return;
    }

    setLoading(false);
    router.push("/auction/summary");
  };

  const handleClickPreviousBtn = () => {
    handlePrevBtn();
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSaveOptionalListItem();
        }}
        className="flex flex-col w-full sm:w-[400px] md:w-[610px] lg:w-[808px] mx-auto"
      >
        <div className="flex flex-col gap-2 items-center mb-6 md:mb-10">
          <p className="text-page-title text-center">
            Inception Live Auction List Item
          </p>
          <p className="text-16 max-w-[570px] text-center">
            Hope your auction for the public to see on our homepage live feed.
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
