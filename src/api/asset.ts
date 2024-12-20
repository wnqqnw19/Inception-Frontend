import axios from "./axios";

export const getAssetsForSummary = async (token: string) => {
  try {
    const response = await axios.post(`/auction/getAssetsForSummary`, {
      token,
    });

    return { message: response.data.message, assets: response.data.data };
  } catch (error: any) {
    console.error(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    throw error.response?.data || new Error(error.message);
  }
};

export const getUpcomingData = async (token: string) => {
  try {
    const response = await axios.post(`/auction/getUpcomingData`, {
      token,
    });

    return { message: response.data.message, assets: response.data.data };
  } catch (error: any) {
    console.error(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    throw error.response?.data || new Error(error.message);
  }
};

export const getAssetForAuction = async (token: string) => {
  try {
    const response = await axios.post(`/auction/getAssetForAuction`, {
      token,
    });
    console.log(response);
    return response.data.data;
  } catch (error: any) {
    console.error(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    throw error.response?.data || new Error(error.message);
  }
};
