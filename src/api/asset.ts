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
    console.log(response.data.data);
    return response.data.data;
  } catch (error: any) {
    console.log(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    return null;
  }
};

export const buyNFT = async (saleId: number, finalMetadataURI: string) => {
  return axios.post(
    `${API_BASE_URL}/auction/buyNFT`,
    { saleId, finalMetadataURI },
    {
      headers: { "ngrok-skip-browser-warning": "69420" },
    }
  );
};
