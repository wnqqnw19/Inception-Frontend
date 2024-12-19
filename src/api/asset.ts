import axios from "./axios";

export const getAssets = async (token: string) => {
  try {
    const response = await axios.post(`/auction/getAssets`, {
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

export const getAssetsForCreator = async (token: string) => {
  try {
    const response = await axios.post(`/auction/getAssetsForCreator`, {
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
