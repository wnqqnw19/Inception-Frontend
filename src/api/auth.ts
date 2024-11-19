import axios from "axios";

const API_BASE_URL = "https://localhost:5000/api";

export const loginOrRegister = async (walletAddress: string) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth`, {
      walletAddress,
    });
    return response.data.user;
  } catch (error) {
    console.error("API Error:", error);
    throw new Error("Failed to login or register");
  }
};
