import axios from "./axios";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const getAssetsForSummary = async (token: string) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auction/getAssetsForSummary`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420",
        },
        body: JSON.stringify({ token }),
      }
    );

    if (!response.ok) {
      const errorBody = await response.json();
      console.log("Failed to fetch assets:", errorBody);
      return null;
    }

    const data = await response.json();
    return { message: data.message, assets: data.data };
  } catch (error: any) {
    console.log("Failed to fetch assets:", error.message || error);
    return null;
  }
};

export const getUpcomingData = async (token: string) => {
  try {
    const response = await axios.post(
      `/auction/getDataForUpcoming`,
      {
        token,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

    return { message: response.data.message, assets: response.data.data };
  } catch (error: any) {
    console.log(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );
    return null;
  }
};

export const getAssetForAuction = async () => {
  try {
    const response = await axios.get(`/auction/getAssetForAuction`, {
      headers: { "ngrok-skip-browser-warning": "69420" },
    });
    return response.data.data;
  } catch (error: any) {
    console.log(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    return null;
  }
};

export const fetchAuctionData = async (id: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/${id}`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching auction data:", error);
    throw error;
  }
};

export const getAllAuctionNFTs = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/getAllAuctionNFTs`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  } catch (error: any) {
    console.error(
      "Failed to fetch auction NFTs:",
      error.response?.data || error.message
    );

    return null;
  }
};

export const getAuctionNFTById = async (tokenId: string) => {
  try {
    console.log("Token ID:", tokenId);
    const response = await fetch(
      `${API_BASE_URL}/auction/NftTokenId/${tokenId}`,
      {
        method: "GET",
        headers: {
          "ngrok-skip-browser-warning": "69420",
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  } catch (error: any) {
    console.log("Failed to fetch auction:", error.message || error);
    return null;
  }
};

export const getAuctionBidderStatus = async (tokenId: string) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auction/getAuctionBidderStatus/${tokenId}`,
      {
        method: "GET",
        headers: {
          "ngrok-skip-browser-warning": "69420",
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.data;
  } catch (error: any) {
    console.log("Failed to fetch auction:", error.message || error);
    return null;
  }
};

export const getNFTsForBidder = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/getNFTsForBidder`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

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

export const getNFTsForCreator = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/getNFTsForCreator`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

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

export const getAuctionResults = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/getAuctionResults`, {
      method: "GET",
      headers: {
        "ngrok-skip-browser-warning": "69420",
      },
    });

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

export const getAuctionWinner = async (
  auctionId: string,
  ownerWalletAddress: string
) => {
  try {
    // const response = await fetch(`${API_BASE_URL}/auction/getAuctionWinner/`, {
    //   method: "POST",
    //   headers: {
    //     "ngrok-skip-browser-warning": "69420",
    //   },
    //   body: JSON.stringify({
    //     auctionId: auctionId,
    //     onwerWalletAddress: onwerWalletAddress,
    //   }),
    // });
    const response = await axios.post(
      `${API_BASE_URL}/auction/getAuctionWinner/`,
      {
        auctionId: auctionId,
        onwerWalletAddress: ownerWalletAddress,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );
    // if (!response.ok) {
    //   throw new Error(`HTTP error! status: ${response.status}`);
    // }

    // const data = await response.json();
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error("fetching the start date:", error);
    throw error;
  }
};

export const saveLiveVideoIpfsUrl = async (
  nftTokenId: string,
  videoIpfsUrl: string
) => {
  try {
    console.log("NftTokenId:", nftTokenId, "LiveVideoIpfsUrl:", videoIpfsUrl);
    const response = await fetch(
      `${API_BASE_URL}/auction/saveLiveVideoIpfsUrl/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "69420",
        },
        body: JSON.stringify({
          nftTokenId: nftTokenId,
          ipfsUrl: videoIpfsUrl,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log(data.data);
    return data.data;
  } catch (error) {
    console.error("Error saving live video URL:", error);
    throw error;
  }
};

export const updateEndAuctionStatus = async (tokenId: string) => {
  try {
    const response = await axios.post(
      `/auction/updateEndAuctionStatus`,
      {
        tokenId,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

    console.log(response);
    return { message: response.data.message };
  } catch (error: any) {
    console.log(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );
    return null;
  }
};
