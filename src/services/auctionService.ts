import axios from "@/api/axios";
import { ethers } from "ethers";
import { DateTime } from "luxon";

import { connectWallet, getContract, getSigner } from "@/utils/contract";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

interface SaveAuctionAssetsResponse {
  responseData: any;
  success: boolean;
}

// Save assets for auction
export const SaveAuctionAssets = async (auctionData: any): Promise<SaveAuctionAssetsResponse | null> => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/saveAssets`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",
      },
      body: JSON.stringify(auctionData),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.log("Failed to create auction:", errorBody);
    }

    const responseData = await response.json();
    return { responseData, success: response.ok };
  } catch (error: any) {
    console.log("Error saving auction:", error.message || error);
    return null;
  }
};

// Get Start date
export const getStartDateOfAuction = async (token: string) => {
  try {
    const response = await axios.post("/auction/getStartDateOfAuction", token, {
      headers: { "ngrok-skip-browser-warning": "69420" },
    });
    console.log("Start date response:", response.data);
    return response.data;
  } catch (error) {
    console.error("fetching the start date:", error);
    throw error;
  }
};

// Create NFT for Sale
export const createNFTForSale = async (
  metadataURI: string,
  price: string,
  recipients: string[],
  percentages: string[]
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);

    const priceInWei = ethers.parseEther(price.toString()); 
    const percentageNumbers = percentages.map((p) => BigInt(p));

    const tx = await contract.createSale(
      metadataURI,
      priceInWei,
      recipients,
      percentageNumbers
    );

    console.log("Transaction Sent:", tx.hash);

    const receipt = await tx.wait();
    console.log("Transaction confirmed:", receipt);

    return {
      success: true,
      message: "Transaction confirmed",
      transaction: receipt,
    };
  } catch (error: any) {
    console.log("Error during transaction:", error);
    return {
      success: false,
      message: "Transaction failed",
      error: error.message || "Unknown error",
    };
  }
};

// Buy NFT
export const buyNFT = async (
  saleId: number,
  metadataURI: string,
  price: string
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);

    const tx = await contract.buyNFT(saleId, metadataURI, {
      value: ethers.parseEther(price),
    });

    console.log("Transaction Hash:", tx.hash);

    const receipt = await tx.hash();
    console.log("Transaction Confirmed", receipt);

    return { success: true, message: "Transaction Confirmed", txHash: receipt };
  } catch (error) {
    console.log("Error during transaction:", error);
    return {
      success: false,
      message: "Transaction failed",
    };
  }
};

// Create NFT for auction
export const createNFTForAuction = async (
  metadataURI: string,
  minBid: string,
  duration: number,
  recipients: string[],
  percentages: string[]
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);
    const minBidWei = ethers.parseEther(minBid);

    console.log("duration in auctionService.ts:", duration);
    const tx = await contract.createAuction(
      metadataURI,
      minBidWei,
      duration,
      recipients,
      percentages
    );
    await tx.wait();
    console.log("Auction created successfully:", tx);
    return { success: true, message: "Transaction Confirmed" };
  } catch (error: any) {
    console.log("Error during transaction:", error);
    return {
      success: false,
      message: error.message || "Transaction failed",
    };
  }
};

// Place Bid
export const placeBid = async (auctionId: number, bidAmount: string) => {
  try {

    console.log("Bid Amount in auctionService.ts:", bidAmount);
    console.log("auction Id in auctionService.ts:", auctionId);
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);
    const bidValue = ethers.parseEther(bidAmount);

    const tx = await contract.placeBid(auctionId, { value: bidValue });
    await tx.wait();

    console.log("Bid placed successfully:", tx);
    return tx;
  } catch (error) {
    console.error("Error placing bid:", error);
    throw error;
  }
};

// Get Auction End Time
export const getAuctionEndTime = (
  startDate: string,
  startTime: string,
  timezone: string,
  biddingValue: number,
  biddingUnit: string
): { formatted: string; timestamp: number | null } => {
  if (!startDate || !startTime || !timezone || !biddingValue || !biddingUnit) {
    console.error("Missing required parameters");
    return { formatted: "Invalid Data", timestamp: null };
  }

  try {
    const startDateTime = DateTime.fromFormat(
      `${startDate} ${startTime}`,
      "EEEE, MMMM d, yyyy h:mm a",
      { zone: timezone }
    );

    if (!startDateTime.isValid) {
      throw new Error("Invalid start date/time format");
    }

    const endDateTime = startDateTime.plus({ [biddingUnit]: biddingValue });

    return {
      formatted: endDateTime.toFormat("EEEE, MMMM d, yyyy h:mm a ZZZZ"),
      timestamp: endDateTime.toSeconds(),
    };
  } catch (error) {
    console.error("Error calculating auction end time:", error);
    return { formatted: "Error in Calculation", timestamp: null };
  }
};

// Check Wallet Balance
export const checkWalletBalance = async () => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const balance = await provider.getBalance(signer.address);
    const formattedBalance = parseFloat(ethers.formatEther(balance));

    console.log("Wallet Balance:", formattedBalance, "ETH");
    return formattedBalance;
  } catch (error) {
    console.error("Failed to get balance:", error);
    return null;
  }
};
