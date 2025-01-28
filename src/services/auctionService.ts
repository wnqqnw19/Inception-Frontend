import axios from "@/api/axios";
import { ethers } from "ethers";

import { connectWallet, getContract, getSigner } from "@/utils/contract";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const SaveAuctionAssets = async (auctionData: any) => {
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
    return responseData;
  } catch (error: any) {
    console.log("Error saving auction:", error.message || error);
    return null;
  }
};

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

    const priceInWei = ethers.parseEther(price);

    const tx = await contract.createSale(
      metadataURI,
      priceInWei,
      recipients,
      percentages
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
