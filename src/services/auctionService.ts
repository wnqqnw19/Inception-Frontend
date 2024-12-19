import axios from "axios";

export const createAuction = async (auctionData: any) => {
  console.log("Save Auction");
  console.log(auctionData);

  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/api/auction/create",
      auctionData,
      {
        headers: {
          "Content-Type": "application/json",
        },
        // timeout: 5000,
      }
    );

    console.log(response.data);

    return response.data;
  } catch (error: any) {
    console.error("Error saving auction error:", error.message);
    throw error;
  }
};
