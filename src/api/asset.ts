import axios from "./axios";

export const getAssetsForSummary = async (token: string) => {
  try {
    const response = await axios.post(
      `/auction/getAssetsForSummary`,
      {
        token,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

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
    const response = await axios.post(
      `/auction/getDataForUpcoming`,
      {
        token,
      },
      { headers: { "ngrok-skip-browser-warning": "69420" } }
    );

    return { message: response.data.message, assets: response.data.data };
  } catch (error: any) {
    console.error(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    throw error.response?.data || new Error(error.message);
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
    console.error(
      "Failed to fetch assets:",
      error.response?.data || error.message
    );

    throw error.response?.data || new Error(error.message);
  }
};
