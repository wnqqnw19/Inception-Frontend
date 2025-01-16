import axios from "@/api/axios";

export const createAuction = async (auctionData: any) => {
  try {
    const response = await axios.post("/auction/create", auctionData, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error: any) {
    console.error("Error saving auction error:", error.message);
    throw error;
  }
};

export const getStartDateOfAuction = async (token: string) => {
  try {
    const response = await axios.post("/auction/getStartDateOfAuction", token, {headers: {"ngrok-skip-browser-warning": "69420",}});
    console.log("Start date response:", response.data);
    return response.data;
  } catch (error) {
    console.error("fetching the start date:", error);
    throw error;
  }
};
