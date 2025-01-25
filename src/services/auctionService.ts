import axios from "@/api/axios";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const createAuction = async (auctionData: any) => {
  try {
    const response = await fetch(`${API_BASE_URL}/auction/create`, {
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
