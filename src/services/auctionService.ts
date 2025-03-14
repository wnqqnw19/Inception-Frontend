import axios from "@/api/axios";
import { Contract, ethers } from "ethers";

import { connectWallet, getContract, getSigner } from "@/utils/contract";
import { CONTRACT_ABI } from "@/utils/inceptioContractABI";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

interface SaveAuctionAssetsResponse {
  responseData: any;
  success: boolean;
}

interface EndAuctionResponse {
  success: boolean;
  message: string;
  data?: any;
}

// Save assets for auction
export const SaveAuctionAssets = async (
  auctionData: any
): Promise<SaveAuctionAssetsResponse | null> => {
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

export const SaveNFTForAuction = async (nftData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/saveNFTForAuction`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "69420",
      },
      body: JSON.stringify(nftData),
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.log("Failed to save NFT:", errorBody);
      return null;
    }

    const responseData = await response.json();
    return { responseData, success: response.ok };
  } catch (error: any) {
    console.log("Error saving NFT:", error.message || error);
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

export const getAuctionStartInfo = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auction/getAuctionStartInfo`,
      {
        method: "GET",
        headers: { "ngrok-skip-browser-warning": "69420" },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error("fetching the start date:", error);
    throw error;
  }
};

// check auction exist on bidder side
export const checkAuctionExists = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/auction/checkAuctionExists`,
      {
        headers: { "ngrok-skip-browser-warning": "69420" },
      }
    );

    return {
      isExistsAuction: response.data.success,
      auctionEndTime: response.data.data.auction_endTime,
      creator_name: response.data.data.creator_name,
    };
  } catch (error: any) {
    console.error("Error checking auction existence:", error);
    return false;
  }
};

// check auction status on creator side
export const checkCreatorAuctionStatus = async () => {
  try {
    const response = await axios.get(
      `${API_BASE_URL}/auction/checkCreatorAuctionStatus`,
      {
        headers: { "ngrok-skip-browser-warning": "69420" },
      }
    );

    if (
      response.data.success &&
      response.data.active_auction &&
      response.data.active_auction.length > 0
    ) {
      return {
        isExistsAuction: true,
        auctionEndTime: response.data.active_auction[0].endTime,
      };
    } else {
      console.error("No active auction found or response indicates failure.");
      return {
        isExistsAuction: false,
        auctionEndTime: null,
      };
    }
  } catch (error: any) {
    console.error("Error checking auction existence:", error);
    return false;
  }
};

// Create NFT for Sale
export const createNFTForSale = async (
  metadataURI: string,
  price: string,
  recipients: string[],
  percentages: string[],
  paymentToken: string,
  paymentTokenAddress: string
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);

    const priceInWei = ethers.parseEther(price.toString());
    const percentageNumbers = percentages.map((p) => BigInt(p));

    // @ts-ignore
    const tx = await contract.createSale(
      metadataURI,
      priceInWei,
      recipients,
      percentageNumbers,
      paymentToken,
      paymentTokenAddress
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

    // @ts-ignore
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
  percentages: string[],
  paymentToken: string,
  paymentTokenAddress: string
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);

    const filteredRecipients = recipients.filter(
      (recipient) => recipient !== ""
    );
    const filteredPercentages = percentages.filter(
      (percentage) => percentage !== "0"
    );
    if (filteredRecipients.length === 0 || filteredPercentages.length === 0) {
      throw new Error("Recipients and percentages cannot be empty.");
    }

    let minBidWei;
    let paymentTokenIndex;
    if (paymentToken == "USD") {
      minBidWei = ethers.parseUnits(minBid.toString(), 6);
      paymentTokenIndex = 1;
    } else {
      minBidWei = ethers.parseEther(minBid);
      paymentTokenIndex = 0;
    }

    if (isNaN(Number(minBidWei))) {
      throw new Error("Min Bid Wei must be a valid number");
    }

    if (!BigInt(minBidWei)) {
      throw new Error("minBidWei conversion failed");
    }

    // @ts-ignore
    const tx = await contract.createAuction(
      metadataURI,
      minBidWei,
      duration,
      filteredRecipients,
      filteredPercentages,
      paymentTokenIndex,
      paymentTokenAddress
    );
    await tx.wait();
    console.log("Auction created successfully:", tx);
    return { success: true, message: "Transaction Confirmed", tx: tx };
  } catch (error: any) {
    console.log("Error during transaction:", error);
    return {
      success: false,
      message: error.message || "Transaction failed",
    };
  }
};

// Place Bid
export const placeNFTBid = async (
  auctionId: number,
  bidAmount: string,
  paymentToken: string
) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const contract = await getContract(provider).connect(signer);

    let bidValue;
    let tx;
    if (paymentToken == "USDT") {
      bidValue = ethers.parseUnits(bidAmount.toString(), 6);
      // @ts-ignore
      tx = await contract.placeBid(auctionId, bidValue);
    } else {
      bidValue = ethers.parseEther(bidAmount);
      console.log("bid value:", bidValue);
      // @ts-ignore
      tx = await contract.placeBid(auctionId, bidValue, {value: bidValue });
    }
    await tx.wait();

    console.log("Bid placed successfully:", tx);
    return tx;
  } catch (error) {
    console.error("Error placing bid:", error);
    throw error;
  }
};

// End Auction
export const endNFTAuction = async (
  auctionId: number,
  finalMetadataURI: string
): Promise<EndAuctionResponse> => {
  try {
    // Get contract and signer
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    if (!signer) {
      return {
        success: false,
        message: "Please connect your wallet to end the auction",
      };
    }

    const contract = await getContract(provider).connect(signer);
    if (!contract) {
      return {
        success: false,
        message: "Failed to get contract instance",
      };
    }

    // @ts-ignore
    const tx = await contract.endAuction(auctionId, finalMetadataURI);
    await tx.wait();

    // Complete the auction end process
    // const result = await completeAuctionEnd(auctionId, finalMetadataURI);

    return {
      success: true,
      message: "Auction ended successfully",
      // data: result.data,
    };
  } catch (error: any) {
    console.error("Error ending auction:", error);
    return {
      success: false,
      message: error.message || "Failed to end auction",
    };
  }
};

export const completeAuctionEnd = async (
  auctionId: number,
  finalMetadataURI: string
): Promise<EndAuctionResponse> => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/auction/complete`,
      {
        auctionId,
        finalMetadataURI,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420",
        },
      }
    );

    return {
      success: true,
      message: "Auction completion process finished",
      data: response.data,
    };
  } catch (error: any) {
    console.error("Error completing auction end process:", error);
    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Failed to complete auction end process",
    };
  }
};

// Get Auction End Time
export const getAuctionEndTime = (
  startDate: string,
  startTime: string,
  timezone: string,
  biddingValue: number,
  biddingUnit: string
): Date => {
  if (!startDate || !startTime || !timezone || !biddingValue || !biddingUnit) {
    console.error("Missing required parameters");
    return new Date();
  }

  try {
    // Parse start date with specific timezone
    const parsedStartDate = new Date(`${startDate} ${startTime}`);

    // Create a new date object for end date calculation
    const endDate = new Date(parsedStartDate);

    // Calculate end date based on bidding unit
    switch (biddingUnit) {
      case "days":
        endDate.setDate(endDate.getDate() + biddingValue);
        break;
      case "hours":
        endDate.setHours(endDate.getHours() + biddingValue);
        break;
      case "minutes":
        endDate.setMinutes(endDate.getMinutes() + biddingValue);
        break;
      default:
        throw new Error("Invalid bidding unit");
    }

    return endDate;
  } catch (error) {
    console.error("Error calculating auction end time:", error);
    return new Date();
  }
};

// Check Wallet Balance
export const checkWalletBalance = async (paymentToken: string) => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    let formattedBalance;

    if (paymentToken === "USDT") {
      const usdtContract = new ethers.Contract(
        "0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7",
        CONTRACT_ABI,
        provider
      );
      const balance = await usdtContract.balanceOf(signer.address);
      formattedBalance = parseFloat(ethers.formatUnits(balance, 6));
    } else {
      const balance = await provider.getBalance(signer.address);
      formattedBalance = parseFloat(ethers.formatEther(balance));
    }

    return formattedBalance;
  } catch (error) {
    console.error("Failed to get balance:", error);
    return null;
  }
};

export const approveUSDT = async () => {
  try {
    const { provider } = await connectWallet();
    const signer = await getSigner(provider);
    const usdtContract = new ethers.Contract(
      "0x88d16190b344f2D420e4F6c22F4Fe1861D830AB7",
      CONTRACT_ABI,
      signer
    );
    const auctionContractAddress = "0xc255901399dd8b906A2Ce60e8BE3306c24CA3439";

    const balance = await usdtContract.balanceOf(await signer.getAddress());
    const amountInUnits = balance.toString();

    const tx = await usdtContract.approve(
      auctionContractAddress,
      amountInUnits
    );
    await tx.wait();
    console.log("Approval successful:", tx);
    return true;
  } catch (error) {
    console.error("Approval failed:", error);
    return false;
  }
};
